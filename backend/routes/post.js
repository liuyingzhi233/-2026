const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const postController = require('../controllers/postController');

// 获取帖子列表（公开）
router.get('/', postController.getPosts);

// 获取用户的帖子（需要登录）- 必须放在 /:id 之前
router.get('/user/my', auth, postController.getUserPosts);

// 获取用户收藏的帖子（需要登录）- 必须放在 /:id 之前
router.get('/user/collected', auth, postController.getCollectedPosts);

// 获取用户的评论（需要登录）- 必须放在 /:id 之前
router.get('/user/comments', auth, postController.getUserComments);

// 管理员：获取被举报的帖子 - 必须放在 /:id 之前
router.get('/admin/reported', auth, admin, postController.getReportedPosts);

// 获取单个帖子（公开）
router.get('/:id', postController.getPost);

// 创建帖子（需要登录）
router.post('/', auth, postController.createPost);

// 点赞帖子（需要登录）
router.put('/like/:id', auth, postController.likePost);

// 收藏帖子（需要登录）
router.put('/collect/:id', auth, postController.collectPost);

// 举报帖子（需要登录）
router.post('/report/:id', auth, postController.reportPost);

// 添加评论（需要登录）
router.post('/comment/:id', auth, postController.addComment);

// 删除评论（需要登录）
router.delete('/comment/:postId/:commentId', auth, postController.deleteComment);

// 删除帖子（需要登录）
router.delete('/:id', auth, postController.deletePost);

// 管理员：忽略举报
router.put('/admin/dismiss/:id', auth, admin, postController.dismissReport);

module.exports = router;
