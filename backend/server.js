const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');
require('dotenv').config();

// 初始化应用
const app = express();

// 连接数据库
connectDB();

// 中间件
app.use(cors()); // 生产环境建议配置具体域名
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// 静态文件服务 - 上传的图片
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// 静态文件服务 - 前端页面
app.use(express.static(path.join(__dirname, '..')));

// 根路径跳转到主界面
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', '主界面', '主界面.html'));
});

// 路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use('/api/building', require('./routes/building'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/post', require('./routes/post'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/checkin', require('./routes/checkIn'));
app.use('/api/ai', require('./routes/ai'));

// 启动服务器
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`服务器运行在端口 ${PORT}`));
console.log('访问地址: http://localhost:' + PORT);