const express = require('express');
const router = express.Router();

// 首页路由
router.get('/', (req, res) => {
  res.json({ 
    message: '欢迎使用 Express.js 应用!', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// 健康检查路由
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// 测试路由
router.get('/test', (req, res) => {
  res.json({ 
    message: 'API 测试成功!', 
    query: req.query 
  });
});

// POST 测试路由
router.post('/test', (req, res) => {
  res.json({ 
    message: 'POST 请求成功!', 
    body: req.body 
  });
});

module.exports = router;