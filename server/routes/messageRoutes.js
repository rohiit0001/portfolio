const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');

// Public route
router.post('/', messageController.sendMessage);

// Admin routes (can be protected with authentication middleware later)
router.get('/', messageController.getAllMessages);
router.put('/:id/read', messageController.markAsRead);
router.delete('/:id', messageController.deleteMessage);

module.exports = router;
