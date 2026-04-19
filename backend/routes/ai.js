const express = require('express');
const router = express.Router();
const { getAIResponse } = require('../controllers/aiController');

// 获取AI回复
router.post('/chat', getAIResponse);

module.exports = router;