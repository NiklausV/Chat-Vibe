const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Configure multer for avatar uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/avatars/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'avatar-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Search users - GET /api/users/search
router.get('/search', auth, async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim().length < 2) {
      return res.json([]);
    }

    const users = await User.find({
      $and: [
        { _id: { $ne: req.userId } },
        {
          $or: [
            { username: { $regex: q, $options: 'i' } },
            { email: { $regex: q, $options: 'i' } }
          ]
        }
      ]
    })
      .select('-password')
      .limit(10);

    console.log(`✅ Search results for "${q}":`, users.length, 'users found');
    res.json(users);
  } catch (error) {
    console.error('❌ Search users error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update avatar - PUT /api/users/avatar
router.put('/avatar', auth, upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Use full URL path
    const avatarUrl = `${process.env.BACKEND_URL || 'http://localhost:5000'}/uploads/avatars/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { avatar: avatarUrl },
      { new: true }
    ).select('-password');

    console.log('✅ Avatar updated for user:', user.username);
    res.json(user); // Make sure to return the full user object
  } catch (error) {
    console.error('❌ Update avatar error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Block user - POST /api/users/block/:userId
router.post('/block/:userId', auth, async (req, res) => {
  try {
    const { userId } = req.params;
    
    console.log('🚫 Block request - Current user:', req.userId, 'Target user:', userId);

    // Validate userId
    if (!userId || userId === 'undefined') {
      return res.status(400).json({ error: 'Invalid user ID' });
    }

    // Check if trying to block self
    if (userId === req.userId.toString()) {
      return res.status(400).json({ error: 'You cannot block yourself' });
    }

    // Find the target user to verify they exist
    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Find current user
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'Current user not found' });
    }

    // Initialize blockedUsers array if it doesn't exist
    if (!user.blockedUsers) {
      user.blockedUsers = [];
    }

    // Check if already blocked
    if (user.blockedUsers.some(id => id.toString() === userId)) {
      return res.status(400).json({ error: 'User is already blocked' });
    }

    // Add to blocked users
    user.blockedUsers.push(userId);
    await user.save();

    console.log('✅ User blocked successfully:', targetUser.username);
    res.json({ 
      message: 'User blocked successfully',
      blockedUser: {
        id: targetUser._id,
        username: targetUser.username
      }
    });
  } catch (error) {
    console.error('❌ Block user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Unblock user - POST /api/users/unblock/:userId
router.post('/unblock/:userId', auth, async (req, res) => {
  try {
    const { userId } = req.params;

    console.log('✅ Unblock request - Current user:', req.userId, 'Target user:', userId);

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (!user.blockedUsers || !user.blockedUsers.some(id => id.toString() === userId)) {
      return res.status(400).json({ error: 'User is not blocked' });
    }

    user.blockedUsers = user.blockedUsers.filter(id => id.toString() !== userId);
    await user.save();

    console.log('✅ User unblocked successfully');
    res.json({ message: 'User unblocked successfully' });
  } catch (error) {
    console.error('❌ Unblock user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get blocked users - GET /api/users/blocked
router.get('/blocked', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate('blockedUsers', '-password');

    console.log('✅ Retrieved blocked users:', user.blockedUsers?.length || 0);
    res.json(user.blockedUsers || []);
  } catch (error) {
    console.error('❌ Get blocked users error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Test route to verify the route is working
router.get('/test', auth, (req, res) => {
  res.json({ 
    message: 'Users route is working',
    userId: req.userId,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;