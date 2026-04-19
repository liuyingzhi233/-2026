const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// 注册
exports.register = async (req, res) => {
  const { phone, password } = req.body;
  
  try {
    // 验证手机号格式（必须是11位数字，且排除管理员账号）
    const adminAccounts = ['admin', '123456'];
    const phoneRegex = /^\d{11}$/;
    
    if (!adminAccounts.includes(phone) && !phoneRegex.test(phone)) {
      return res.status(400).json({ msg: '普通用户账号必须是11位电话号码' });
    }
    
    // 检查用户是否已存在
    let user = await User.findOne({ phone });
    if (user) {
      return res.status(400).json({ msg: '该手机号已注册' });
    }
    
    // 创建新用户
    user = new User({ phone, password });
    
    // 密码加密
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
    
    // 保存用户
    await user.save();
    
    // 生成JWT
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    
    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 登录
exports.login = async (req, res) => {
  const { phone, password } = req.body;
  
  try {
    // 查找用户
    let user = await User.findOne({ phone });
    if (!user) {
      return res.status(400).json({ msg: '手机号或密码错误' });
    }
    
    // 验证密码
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: '手机号或密码错误' });
    }
    
    // 生成JWT
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    
    res.json({ token, user: { phone: user.phone, id: user.id } });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};