const User = require('../models/User');
const Feedback = require('../models/Feedback');
const bcrypt = require('bcryptjs');

// 获取用户信息
exports.getUserInfo = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 更新用户信息
exports.updateUserInfo = async (req, res) => {
  const { name, nickname, email, phone, gender, birthday, location, occupation, bio, interests } = req.body;
  
  try {
    const user = await User.findById(req.user.id);
    
    // 更新所有字段
    user.personalInfo = {
      name: name || user.personalInfo?.name,
      nickname: nickname || user.personalInfo?.nickname,
      email: email || user.personalInfo?.email,
      phone: phone || user.personalInfo?.phone,
      gender: gender || user.personalInfo?.gender,
      birthday: birthday || user.personalInfo?.birthday,
      location: location || user.personalInfo?.location,
      occupation: occupation || user.personalInfo?.occupation,
      bio: bio || user.personalInfo?.bio,
      interests: interests || user.personalInfo?.interests
    };
    
    await user.save();
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 更新个人资料
exports.updateProfile = async (req, res) => {
  const { name, bio, gender, location, avatar } = req.body;
  
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }
    
    user.personalInfo = user.personalInfo || {};
    if (name) user.personalInfo.name = name;
    if (bio !== undefined) user.personalInfo.bio = bio;
    if (gender !== undefined) user.personalInfo.gender = gender;
    if (location !== undefined) user.personalInfo.location = location;
    if (avatar !== undefined) user.personalInfo.avatar = avatar;
    
    await user.save();
    
    res.json({ msg: '更新成功', user: user });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 修改密码
exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }
    
    // 验证当前密码
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: '当前密码错误' });
    }
    
    // 加密新密码
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    
    await user.save();
    
    res.json({ msg: '密码修改成功' });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 提交反馈
exports.submitFeedback = async (req, res) => {
  const { type, content, contact } = req.body;
  
  try {
    const feedback = new Feedback({
      user: req.user.id,
      type,
      content,
      contact
    });
    
    await feedback.save();
    
    res.json({ msg: '反馈提交成功' });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};
