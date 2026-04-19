const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const createFirstAdmin = async () => {
  try {
    // 连接数据库
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('数据库连接成功');
    
    // 检查是否已存在管理员
    const adminExists = await User.findOne({ role: 'admin' });
    
    if (adminExists) {
      console.log('管理员账号已存在');
      console.log('管理员手机号:', adminExists.phone);
      process.exit(0);
    }
    
    // 创建第一个管理员账号
    const adminPhone = 'admin'; // 管理员手机号
    const adminPassword = 'admin123'; // 管理员密码
    
    const admin = new User({
      phone: adminPhone,
      password: adminPassword,
      role: 'admin',
      personalInfo: {
        name: '系统管理员'
      }
    });
    
    // 密码加密（重要！）
    const salt = await bcrypt.genSalt(10);
    admin.password = await bcrypt.hash(admin.password, salt);
    
    await admin.save();
    
    console.log('✅ 管理员账号创建成功！');
    console.log('-----------------------------------');
    console.log('管理员手机号:', adminPhone);
    console.log('管理员密码:', adminPassword);
    console.log('-----------------------------------');
    console.log('请登录后立即修改密码！');
    
    process.exit(0);
  } catch (error) {
    console.error('错误:', error);
    process.exit(1);
  }
};

createFirstAdmin();
