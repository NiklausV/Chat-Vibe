const jwt = require('jsonwebtoken');
const Message = require('../models/Message');
const Conversation = require('../models/Conversation');
const User = require('../models/User');

const connectedUsers = new Map();

const socketHandler = (io) => {
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      console.error('❌ No token provided');
      return next(new Error('Authentication error: No token'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Check for userId in decoded token 
      if (!decoded.userId) {
        console.error('❌ Token missing userId:', decoded);
        return next(new Error('Authentication error: Invalid token format'));
      }
      
      socket.userId = decoded.userId;
      console.log('✅ Socket authenticated for user:', socket.userId);
      next();
    } catch (error) {
      console.error('❌ Token verification failed:', error.message);
      next(new Error('Authentication error: ' + error.message));
    }
  });

  io.on('connection', async (socket) => {
    console.log('👤 User connected:', socket.userId);

    try {
      // Store socket connection
      connectedUsers.set(socket.userId.toString(), socket.id);

      // Update user online status
      await User.findByIdAndUpdate(socket.userId, { 
        online: true,
        lastSeen: new Date()
      });

      // Emit online status to all users
      io.emit('user-online', { userId: socket.userId.toString() });

      // Join user's conversations
      const conversations = await Conversation.find({
        participants: socket.userId
      });

      conversations.forEach((conv) => {
        socket.join(conv._id.toString());
        console.log(`User ${socket.userId} joined conversation ${conv._id}`);
      });

      // Send message
      socket.on('send-message', async (data) => {
        try {
          const { conversationId, content } = data;

          const message = new Message({
            conversationId,
            sender: socket.userId,
            content
          });

          await message.save();
          await message.populate('sender', '-password');

          // Update conversation's last message
          await Conversation.findByIdAndUpdate(conversationId, {
            lastMessage: message._id,
            updatedAt: new Date()
          });

          // Emit to all users in conversation
          io.to(conversationId).emit('new-message', message);
          
          console.log(`Message sent in conversation ${conversationId}`);
        } catch (error) {
          console.error('Error sending message:', error);
          socket.emit('error', { message: error.message });
        }
      });

      // Typing indicator
      socket.on('typing', (data) => {
        const { conversationId } = data;
        socket.to(conversationId).emit('typing', {
          userId: socket.userId.toString(),
          conversationId
        });
      });

      socket.on('stop-typing', (data) => {
        const { conversationId } = data;
        socket.to(conversationId).emit('stop-typing', {
          userId: socket.userId.toString(),
          conversationId
        });
      });

      // Mark messages as read
      socket.on('mark-read', async (data) => {
        try {
          const { conversationId } = data;
          await Message.updateMany(
            { 
              conversationId, 
              sender: { $ne: socket.userId },
              read: false 
            },
            { read: true }
          );
          
          socket.to(conversationId).emit('messages-read', {
            conversationId,
            userId: socket.userId.toString()
          });
        } catch (error) {
          console.error('Error marking messages as read:', error);
        }
      });

      // Disconnect
      socket.on('disconnect', async (reason) => {
        console.log('👋 User disconnected:', socket.userId, 'Reason:', reason);
        
        const userIdStr = socket.userId?.toString();
        if (userIdStr) {
          connectedUsers.delete(userIdStr);

          try {
            await User.findByIdAndUpdate(socket.userId, {
              online: false,
              lastSeen: new Date()
            });

            io.emit('user-offline', { userId: userIdStr });
          } catch (error) {
            console.error('Error updating user offline status:', error);
          }
        }
      });

    } catch (error) {
      console.error('Error in socket connection handler:', error);
      socket.disconnect();
    }
  });
};

module.exports = socketHandler;