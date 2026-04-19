const express = require('express');
const router = express.Router();
const checkInController = require('../controllers/checkInController');
const auth = require('../middleware/auth');

// 打卡建筑
router.post('/', auth, checkInController.checkInBuilding);

// 获取用户打卡记录
router.get('/', auth, checkInController.getUserCheckIns);

// 取消打卡
router.delete('/:checkInId', auth, checkInController.cancelCheckIn);

// 更新打卡记录
router.put('/:checkInId', auth, checkInController.updateCheckIn);

// 获取打卡统计
router.get('/stats', auth, checkInController.getCheckInStats);

module.exports = router;