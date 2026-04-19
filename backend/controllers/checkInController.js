const User = require('../models/User');

// 打卡建筑
exports.checkInBuilding = async (req, res) => {
  try {
    const { buildingId, buildingName, notes, photos } = req.body;
    const userId = req.user.id;

    // 查找用户
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }

    // 检查是否已经打卡过该建筑
    const existingCheckIn = user.checkIns.find(
      checkIn => checkIn.buildingId === buildingId
    );

    if (existingCheckIn) {
      return res.status(400).json({ msg: '您已经打卡过该建筑' });
    }

    // 添加打卡记录
    user.checkIns.push({
      buildingId,
      buildingName: buildingName || buildingId,
      notes,
      photos: photos || []
    });

    await user.save();

    res.json({
      success: true,
      msg: '打卡成功',
      checkIn: user.checkIns[user.checkIns.length - 1]
    });
  } catch (error) {
    console.error('打卡失败:', error);
    res.status(500).json({ msg: '打卡失败', error: error.message });
  }
};

// 获取用户打卡记录
exports.getUserCheckIns = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate('checkIns.buildingId');
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }

    res.json({
      success: true,
      checkIns: user.checkIns.sort((a, b) => b.checkInDate - a.checkInDate)
    });
  } catch (error) {
    console.error('获取打卡记录失败:', error);
    res.status(500).json({ msg: '获取打卡记录失败', error: error.message });
  }
};

// 取消打卡
exports.cancelCheckIn = async (req, res) => {
  try {
    const { checkInId } = req.params;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }

    // 查找并删除打卡记录
    const checkInIndex = user.checkIns.findIndex(
      checkIn => checkIn._id.toString() === checkInId
    );

    if (checkInIndex === -1) {
      return res.status(404).json({ msg: '打卡记录不存在' });
    }

    user.checkIns.splice(checkInIndex, 1);
    await user.save();

    res.json({
      success: true,
      msg: '取消打卡成功'
    });
  } catch (error) {
    console.error('取消打卡失败:', error);
    res.status(500).json({ msg: '取消打卡失败', error: error.message });
  }
};

// 更新打卡记录
exports.updateCheckIn = async (req, res) => {
  try {
    const { checkInId } = req.params;
    const { notes, photos } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }

    // 查找打卡记录
    const checkIn = user.checkIns.find(
      checkIn => checkIn._id.toString() === checkInId
    );

    if (!checkIn) {
      return res.status(404).json({ msg: '打卡记录不存在' });
    }

    // 更新打卡记录
    if (notes !== undefined) checkIn.notes = notes;
    if (photos !== undefined) checkIn.photos = photos;

    await user.save();

    res.json({
      success: true,
      msg: '更新打卡记录成功',
      checkIn
    });
  } catch (error) {
    console.error('更新打卡记录失败:', error);
    res.status(500).json({ msg: '更新打卡记录失败', error: error.message });
  }
};

// 获取打卡统计
exports.getCheckInStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }

    const stats = {
      totalCheckIns: user.checkIns.length,
      uniqueBuildings: [...new Set(user.checkIns.map(c => c.buildingId.toString()))].length,
      recentCheckIns: user.checkIns
        .sort((a, b) => b.checkInDate - a.checkInDate)
        .slice(0, 5)
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('获取打卡统计失败:', error);
    res.status(500).json({ msg: '获取打卡统计失败', error: error.message });
  }
};