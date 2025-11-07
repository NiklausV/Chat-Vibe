const express = require('express');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all conversations for user
router.get('/', auth, async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.userId
    })
      .populate('participants', '-password')
      .populate('lastMessage')
      .sort({ updatedAt: -1 });

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create or get conversation
router.post('/', auth, async (req, res) => {
  try {
    const { userId, participantId } = req.body;
    const otherUserId = userId || participantId;

    // Check if conversation exists
    let conversation = await Conversation.findOne({
      participants: { $all: [req.userId, otherUserId] },
      isGroup: false
    }).populate('participants', '-password');

    if (!conversation) {
      // Create new conversation
      conversation = new Conversation({
        participants: [req.userId, otherUserId]
      });
      await conversation.save();
      await conversation.populate('participants', '-password');
    }

    res.json(conversation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get messages for a conversation
router.get('/:conversationId/messages', auth, async (req, res) => {
  try {
    const { conversationId } = req.params;

    // Verify user is part of conversation
    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.userId
    });

    if (!conversation) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const messages = await Message.find({ conversationId })
      .populate('sender', '-password')
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Send message
router.post('/:conversationId/messages', auth, async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { content } = req.body;

    // Verify user is part of conversation
    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.userId
    });

    if (!conversation) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const message = new Message({
      conversationId,
      sender: req.userId,
      content
    });

    await message.save();
    await message.populate('sender', '-password');

    // Update conversation's last message
    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: message._id,
      updatedAt: Date.now()
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Clear conversation (delete all messages)
router.delete('/:conversationId/messages', auth, async (req, res) => {
  try {
    const { conversationId } = req.params;

    // Verify user is part of conversation
    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.userId
    });

    if (!conversation) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Delete all messages in the conversation
    await Message.deleteMany({ conversationId });

    // Update conversation's last message
    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: null,
      updatedAt: Date.now()
    });

    res.json({ message: 'Conversation cleared successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark messages as read
router.post('/:conversationId/read', auth, async (req, res) => {
  try {
    const { conversationId } = req.params;

    // Update all unread messages to read
    await Message.updateMany(
      {
        conversationId,
        sender: { $ne: req.userId },
        read: false
      },
      { read: true }
    );

    res.json({ message: 'Messages marked as read' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;