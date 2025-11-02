// routes/chatRoutes.js
const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// Get all conversations for a user
router.get('/conversations/:userId', chatController.getConversations);

// Get all messages in a conversation
router.get('/messages/:conversationId', chatController.getMessages);

// Send a message
router.post('/messages', chatController.sendMessage);

module.exports = router;
