const User = require('../models/User');

// 检查是否为管理员
module.exports = async function(req, res, next) {
  try {
    // 从请求中获取用户信息（已经通过 auth 中间件验证）
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }
    
    // 检查是否为管理员
    if (user.role !== 'admin') {
      return res.status(403).json({ msg: '权限不足，需要管理员权限' });
    }
    
    // 是管理员，继续执行
    next();
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};
