const express = require('express');
const config = require('./config/config');

const app = express();

// 中间件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 导入路由
const indexRouter = require('./routes/index');
app.use('/', indexRouter);

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '服务器内部错误' });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({ error: '路由不存在' });
});

// 启动服务器
app.listen(config.port, () => {
  console.log(`服务器运行在端口 ${config.port}`);
});

module.exports = app;