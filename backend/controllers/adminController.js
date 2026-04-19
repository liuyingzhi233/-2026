const User = require('../models/User');
const Feedback = require('../models/Feedback');

// 获取所有用户列表（管理员功能）
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 更改用户角色（管理员功能）
exports.changeUserRole = async (req, res) => {
  const { userId, role } = req.body;
  
  try {
    // 验证角色值
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ msg: '无效的角色类型' });
    }
    
    // 查找并更新用户
    const user = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }
    
    res.json({ msg: '角色更新成功', user });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 删除用户（管理员功能）
exports.deleteUser = async (req, res) => {
  const { userId } = req.params;
  
  try {
    const user = await User.findByIdAndDelete(userId);
    
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }
    
    res.json({ msg: '用户已删除' });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 创建管理员账号（管理员功能）
exports.createAdmin = async (req, res) => {
  const { phone, password } = req.body;
  
  try {
    // 检查用户是否已存在
    let user = await User.findOne({ phone });
    if (user) {
      return res.status(400).json({ msg: '该手机号已注册' });
    }
    
    // 创建管理员账号
    user = new User({
      phone,
      password,
      role: 'admin'
    });
    
    await user.save();
    
    res.json({ msg: '管理员账号创建成功', userId: user._id });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取用户统计信息（管理员功能）
exports.getUserStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const adminCount = await User.countDocuments({ role: 'admin' });
    const userCount = await User.countDocuments({ role: 'user' });
    
    res.json({
      total: totalUsers,
      admins: adminCount,
      users: userCount
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取所有反馈列表（管理员功能）
exports.getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .sort({ createdAt: -1 })
      .populate('user', 'phone personalInfo');
    res.json(feedbacks);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 更新反馈状态（管理员功能）
exports.updateFeedbackStatus = async (req, res) => {
  const { feedbackId } = req.params;
  const { status, reply } = req.body;
  
  try {
    const feedback = await Feedback.findById(feedbackId);
    
    if (!feedback) {
      return res.status(404).json({ msg: '反馈不存在' });
    }
    
    if (status) feedback.status = status;
    if (reply !== undefined) feedback.reply = reply;
    feedback.updatedAt = Date.now();
    
    await feedback.save();
    
    res.json({ msg: '反馈状态更新成功', feedback });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 删除反馈（管理员功能）
exports.deleteFeedback = async (req, res) => {
  const { feedbackId } = req.params;
  
  try {
    const feedback = await Feedback.findByIdAndDelete(feedbackId);
    
    if (!feedback) {
      return res.status(404).json({ msg: '反馈不存在' });
    }
    
    res.json({ msg: '反馈已删除' });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取反馈统计（管理员功能）
exports.getFeedbackStats = async (req, res) => {
  try {
    const total = await Feedback.countDocuments();
    const pending = await Feedback.countDocuments({ status: 'pending' });
    const processing = await Feedback.countDocuments({ status: 'processing' });
    const resolved = await Feedback.countDocuments({ status: 'resolved' });
    
    res.json({
      total,
      pending,
      processing,
      resolved
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};
