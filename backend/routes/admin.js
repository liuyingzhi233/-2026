const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const adminController = require('../controllers/adminController');
const postController = require('../controllers/postController');

// 所有管理员路由都需要先验证登录，再验证管理员权限
router.use(auth);
router.use(admin);

// 获取所有用户列表
router.get('/users', adminController.getAllUsers);

// 获取用户统计信息
router.get('/stats', adminController.getUserStats);

// 更改用户角色
router.put('/role', adminController.changeUserRole);

// 删除用户
router.delete('/user/:userId', adminController.deleteUser);

// 创建管理员账号
router.post('/create-admin', adminController.createAdmin);

// 获取所有反馈列表
router.get('/feedbacks', adminController.getAllFeedbacks);

// 获取反馈统计
router.get('/feedback-stats', adminController.getFeedbackStats);

// 更新反馈状态
router.put('/feedback/:feedbackId', adminController.updateFeedbackStatus);

// 删除反馈
router.delete('/feedback/:feedbackId', adminController.deleteFeedback);

// 获取被举报的帖子
router.get('/reported-posts', postController.getReportedPosts);

// 忽略举报
router.put('/dismiss-report/:id', postController.dismissReport);

module.exports = router;
