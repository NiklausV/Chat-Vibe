const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const DiscordStrategy = require('passport-discord').Strategy;
const { sendPasswordResetEmail, sendWelcomeEmail } = require('../utils/emailService');

const router = express.Router();

// Function to generate JWT token 
const generateToken = (userId) => {
  return jwt.sign(
    { userId: userId }, // Use 'userId' not 'id'
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Google Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: `${process.env.BACKEND_URL}/api/auth/google/callback`
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ 
        $or: [
          { googleId: profile.id },
          { email: profile.emails[0].value }
        ]
      });

      if (user) {
        if (!user.googleId) {
          user.googleId = profile.id;
          await user.save();
        }
      } else {
        user = await User.create({
          googleId: profile.id,
          username: profile.displayName || profile.emails[0].value.split('@')[0],
          email: profile.emails[0].value,
          avatar: profile.photos[0]?.value,
          provider: 'google'
        });
      }

      done(null, user);
    } catch (error) {
      done(error, null);
    }
  }
));

// GitHub Strategy
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: `${process.env.BACKEND_URL}/api/auth/github/callback`,
    scope: ['user:email']
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails?.[0]?.value;
      
      let user = await User.findOne({ 
        $or: [
          { githubId: profile.id },
          { email: email }
        ]
      });

      if (user) {
        if (!user.githubId) {
          user.githubId = profile.id;
          await user.save();
        }
      } else {
        user = await User.create({
          githubId: profile.id,
          username: profile.username,
          email: email,
          avatar: profile.photos[0]?.value,
          provider: 'github'
        });
      }

      done(null, user);
    } catch (error) {
      done(error, null);
    }
  }
));

// Discord Strategy
passport.use(new DiscordStrategy({
    clientID: process.env.DISCORD_CLIENT_ID,
    clientSecret: process.env.DISCORD_CLIENT_SECRET,
    callbackURL: `${process.env.BACKEND_URL}/api/auth/discord/callback`,
    scope: ['identify', 'email']
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ 
        $or: [
          { discordId: profile.id },
          { email: profile.email }
        ]
      });

      if (user) {
        if (!user.discordId) {
          user.discordId = profile.id;
          await user.save();
        }
      } else {
        user = await User.create({
          discordId: profile.id,
          username: profile.username,
          email: profile.email,
          avatar: `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`,
          provider: 'discord'
        });
      }

      done(null, user);
    } catch (error) {
      done(error, null);
    }
  }
));

// Google OAuth routes
router.get('/google', 
  passport.authenticate('google', { 
    scope: ['profile', 'email'],
    session: false 
  })
);

router.get('/google/callback',
  passport.authenticate('google', { 
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=Google authentication failed`,
    session: false 
  }),
  (req, res) => {
    
    const token = generateToken(req.user._id);

   
    const userData = encodeURIComponent(JSON.stringify({
      id: req.user._id.toString(), // Changed from _id to id
      username: req.user.username,
      email: req.user.email,
      avatar: req.user.avatar
    }));

    res.redirect(`${process.env.FRONTEND_URL}/auth-callback?token=${token}&user=${userData}`);
  }
);

// GitHub OAuth routes
router.get('/github',
  passport.authenticate('github', { 
    scope: ['user:email'],
    session: false 
  })
);

router.get('/github/callback',
  passport.authenticate('github', { 
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=GitHub authentication failed`,
    session: false 
  }),
  (req, res) => {
    const token = generateToken(req.user._id);

    const userData = encodeURIComponent(JSON.stringify({
      id: req.user._id.toString(),
      username: req.user.username,
      email: req.user.email,
      avatar: req.user.avatar
    }));

    res.redirect(`${process.env.FRONTEND_URL}/auth-callback?token=${token}&user=${userData}`);
  }
);

// Discord OAuth routes
router.get('/discord',
  passport.authenticate('discord', { 
    scope: ['identify', 'email'],
    session: false 
  })
);

router.get('/discord/callback',
  passport.authenticate('discord', { 
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=Discord authentication failed`,
    session: false 
  }),
  (req, res) => {
    const token = generateToken(req.user._id);

    const userData = encodeURIComponent(JSON.stringify({
      id: req.user._id.toString(),
      username: req.user.username,
      email: req.user.email,
      avatar: req.user.avatar
    }));

    res.redirect(`${process.env.FRONTEND_URL}/auth-callback?token=${token}&user=${userData}`);
  }
);

// Sign up 
router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword,
      provider: 'local'
    });

    await user.save();

    // Send welcome email 
    sendWelcomeEmail(email, username).catch(err => 
      console.error('Welcome email failed:', err)
    );

    const token = generateToken(user._id);

    res.status(201).json({
      data: { 
        token,
        user: {
          id: user._id.toString(), 
          username: user.username,
          email: user.email,
          avatar: user.avatar
        }
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('=== LOGIN REQUEST START ===');
    console.log('Email:', email);
    console.log('Password provided:', !!password);

    const user = await User.findOne({ email });
    if (!user) {
      console.log('❌ User not found:', email);
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    console.log('✅ User found:', user.email);
    console.log('User has password:', !!user.password);
    console.log('User provider:', user.provider);

    // Check if user has a password (OAuth users might not)
    if (!user.password) {
      console.log('❌ User has no password (OAuth account)');
      return res.status(400).json({ error: 'Please sign in with your social account' });
    }

    // Compare passwords
    console.log('🔐 Comparing passwords...');
    const isMatch = await bcrypt.compare(password, user.password);
    console.log('Password match result:', isMatch);
    
    if (!isMatch) {
      console.log('❌ Password mismatch for:', email);
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Update online status
    user.online = true;
    await user.save();

    // Generate token
    const token = generateToken(user._id);
    console.log('✅ Token generated:', !!token);

    // Prepare response
    const responseData = {
      data: {
        token: token,
        user: {
          id: user._id.toString(),
          username: user.username,
          email: user.email,
          avatar: user.avatar
        }
      }
    };

    console.log('📤 Sending response:', JSON.stringify(responseData, null, 2));
    console.log('=== LOGIN REQUEST END ===');

    res.json(responseData);
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search users
router.get('/users/search', auth, async (req, res) => {
  try {
    const { query } = req.query;
    const users = await User.find({
      $and: [
        { _id: { $ne: req.userId } },
        {
          $or: [
            { username: { $regex: query, $options: 'i' } },
            { email: { $regex: query, $options: 'i' } }
          ]
        }
      ]
    }).select('-password').limit(10);

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// forgot-password route
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      // Don't reveal if user exists or not for security
      return res.json({ message: 'If that email exists, a reset link has been sent' });
    }

    // Generate reset token
    const resetToken = jwt.sign(
      { userId: user._id, purpose: 'password-reset' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    
    // Send email
    try {
      await sendPasswordResetEmail(user.email, resetUrl, user.username);
      console.log('✅ Password reset email sent to:', user.email);
    } catch (emailError) {
      console.error('❌ Failed to send email:', emailError);
      // Still return success to not reveal if user exists
    }

    res.json({ 
      message: 'If that email exists, a reset link has been sent',
      // Remove this in production:
      resetUrl: process.env.NODE_ENV === 'development' ? resetUrl : undefined
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});


// Reset Password 
router.post('/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    console.log('🔐 Reset password request received');
    console.log('Token present:', !!token);
    console.log('New password present:', !!newPassword);

    // Validate inputs
    if (!token || !newPassword) {
      return res.status(400).json({ error: 'Token and new password are required' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('✅ Token verified:', decoded);
    } catch (err) {
      console.error('❌ Token verification failed:', err.message);
      if (err.name === 'TokenExpiredError') {
        return res.status(400).json({ error: 'Reset link has expired. Please request a new one.' });
      }
      return res.status(400).json({ error: 'Invalid or expired reset link' });
    }
    
    // Check if token has correct purpose
    if (decoded.purpose !== 'password-reset') {
      console.error('❌ Invalid token purpose:', decoded.purpose);
      return res.status(400).json({ error: 'Invalid reset token' });
    }

    // Find user
    const user = await User.findById(decoded.userId);
    if (!user) {
      console.error('❌ User not found:', decoded.userId);
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('👤 Resetting password for user:', user.email);

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user password
    await User.findByIdAndUpdate(decoded.userId, {
      password: hashedPassword
    });

    console.log('✅ Password reset successful for:', user.email);

    res.json({ 
      message: 'Password reset successful',
      email: user.email 
    });
  } catch (error) {
    console.error('❌ Reset password error:', error);
    res.status(500).json({ error: 'Failed to reset password. Please try again.' });
  }
});

module.exports = router;