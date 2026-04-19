const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // 服务器选择超时5秒
      socketTimeoutMS: 45000, // 套接字超时45秒
      maxPoolSize: 10 // 连接池大小
    });
    console.log('数据库连接成功');
  } catch (error) {
    console.error('数据库连接失败:', error);
    // 不退出进程，允许重试
    setTimeout(connectDB, 5000);
  }
};

module.exports = connectDB;
