# Magic Node Express 项目

这是一个基于 Express.js 框架的 Node.js 项目。

## 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式启动
```bash
npm run dev
```

### 生产模式启动
```bash
npm start
```

## 项目结构
- `index.js`: 应用入口文件
- `routes/`: 路由定义
- `config/`: 配置文件
- `package.json`: 项目配置和依赖

## API 路由
- `GET /` - 首页
- `GET /health` - 健康检查
- `GET /test` - 测试路由
- `POST /test` - POST 测试路由

## 环境变量
- `PORT` - 服务器端口 (默认: 3000)
- `NODE_ENV` - 环境 (默认: development)