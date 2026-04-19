const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const resetAdmin = async () => {
  try {
    // 连接数据库
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('数据库连接成功');
    
    // 删除所有管理员账号
    await User.deleteMany({ role: 'admin' });
    console.log('已删除所有管理员账号');
    
    // 创建新的管理员账号
    const admin = new User({
      phone: 'admin',
      password: 'admin123',  // 先设置明文密码
      role: 'admin',
      personalInfo: {
        name: '系统管理员'
      }
    });
    
    // 密码加密（重要！）
    const salt = await bcrypt.genSalt(10);
    admin.password = await bcrypt.hash(admin.password, salt);
    
    await admin.save();
    
    console.log('✅ 管理员账号重置成功！');
    console.log('-----------------------------------');
    console.log('管理员手机号: admin');
    console.log('管理员密码: admin123');
    console.log('-----------------------------------');
    
    process.exit(0);
  } catch (error) {
    console.error('错误:', error);
    process.exit(1);
  }
};

resetAdmin();
