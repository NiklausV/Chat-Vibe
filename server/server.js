require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const passport = require('passport');
const path = require('path');
const fs = require('fs');


// Models
const User = require('./models/User');
const Message = require('./models/Message');
const Conversation = require('./models/Conversation');

// Routes 
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users'); 
const conversationRoutes = require('./routes/conversations'); 
const messageRoutes = require('./routes/messages');
const contactRoutes = require('./routes/contact');

// Initialize app
const app = express();
const server = http.createServer(app);

// CORS
const corsOptions = {
  origin: process.env.CORS_ORIGINS?.split(',') || process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','OPTIONS']
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());


// File uploads
const uploadsDir = path.join(__dirname, 'uploads/avatars');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/conversations', conversationRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/contact', contactRoutes);

// Health checks
app.get('/health', (req, res) => res.json({ status: 'ok', message: 'Server running' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Server running' }));

// Socket.IO setup
const io = new Server(server, { cors: corsOptions });

// Socket auth middleware
io.use(async (socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error('Authentication error'));
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.userId;

    // Set user online immediately
    await User.findByIdAndUpdate(socket.userId, { online: true, lastSeen: new Date() });
    next();
  } catch (err) {
    next(new Error('Authentication error'));
  }
});

// Socket.IO connection
io.on('connection', async (socket) => {
  console.log('User connected:', socket.userId);

  // Join personal room
  socket.join(socket.userId);

  // Join all user's conversation rooms
  const conversations = await Conversation.find({ participants: socket.userId });
  conversations.forEach(conv => socket.join(conv._id.toString()));

  // Broadcast online status
  socket.broadcast.emit('user-online', { userId: socket.userId });

  // Handle send message
  socket.on('send-message', async ({ conversationId, content }) => {
  try {
    // Find conversation and check for blocks
    const conversation = await Conversation.findById(conversationId).populate('participants', 'blockedUsers');
    
    // Check if any participant has blocked the sender
    const isBlocked = conversation.participants.some(participant => 
      participant._id.toString() !== socket.userId && 
      participant.blockedUsers?.some(blockedId => blockedId.toString() === socket.userId)
    );
    
    if (isBlocked) {
      socket.emit('message-error', { error: 'Cannot send message: User has blocked you' });
      return;
    }
    
    const message = new Message({ conversationId, sender: socket.userId, content });
    await message.save();
    await message.populate('sender', '-password');

    // Update conversation
    await Conversation.findByIdAndUpdate(conversationId, { 
      lastMessage: message._id, 
      updatedAt: new Date() 
    });

    // Emit to all participants
    conversation.participants.forEach(pid => {
      io.to(pid.toString()).emit('new-message', { 
        ...message.toObject(), 
        conversationId 
      });
    });
  } catch (err) {
    console.error('Send message error:', err);
    socket.emit('message-error', { error: 'Failed to send message' });
  }
});

  // Typing indicators
  socket.on('typing', async ({ conversationId }) => {
    const conversation = await Conversation.findById(conversationId);
    conversation.participants.forEach(pid => {
      if (pid.toString() !== socket.userId)
        io.to(pid.toString()).emit('user-typing', { userId: socket.userId, conversationId });
    });
  });

  socket.on('stop-typing', async ({ conversationId }) => {
    const conversation = await Conversation.findById(conversationId);
    conversation.participants.forEach(pid => {
      if (pid.toString() !== socket.userId)
        io.to(pid.toString()).emit('user-stop-typing', { userId: socket.userId, conversationId });
    });
  });

  // Message deletion with broadcast
  socket.on('message-deleted', async ({ conversationId, messageId }) => {
    try {
      // Find and mark message as deleted
      const message = await Message.findByIdAndUpdate(
        messageId,
        { deleted: true, content: 'This message was deleted' },
        { new: true }
      );

      if (message) {
        // Broadcast to all participants in the conversation
        const conversation = await Conversation.findById(conversationId);
        conversation.participants.forEach(pid => {
          io.to(pid.toString()).emit('message-deleted', { messageId, conversationId });
        });
      }
    } catch (err) {
      console.error('Message deletion error:', err);
    }
  });

  // Chat clearing with broadcast
  socket.on('conversation-cleared', async ({ conversationId }) => {
    try {
      // Delete all messages
      await Message.deleteMany({ conversationId });

      // Update conversation
      await Conversation.findByIdAndUpdate(conversationId, {
        lastMessage: null,
        updatedAt: new Date()
      });

      // Broadcast to all participants
      const conversation = await Conversation.findById(conversationId);
      conversation.participants.forEach(pid => {
        io.to(pid.toString()).emit('conversation-cleared', { conversationId });
      });

      console.log(`Conversation ${conversationId} cleared successfully`);
    } catch (err) {
      console.error('Conversation clear error:', err);
      socket.emit('error', { message: 'Failed to clear conversation' });
    }
  });

  // Disconnect
  socket.on('disconnect', async () => {
    console.log('User disconnected:', socket.userId);
    try {
      await User.findByIdAndUpdate(socket.userId, { online: false, lastSeen: new Date() });
      socket.broadcast.emit('user-offline', { userId: socket.userId });
    } catch (err) {
      console.error('Disconnect error:', err);
    }
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: process.env.NODE_ENV === 'production' ? 'Something went wrong!' : err.message });
});

// 404
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Socket.IO ready`);
});