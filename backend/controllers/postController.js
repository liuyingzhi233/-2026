const Post = require('../models/Post');
const User = require('../models/User');

// 创建帖子
exports.createPost = async (req, res) => {
  const { title, content, images, tags } = req.body;
  
  try {
    const post = new Post({
      author: req.user.id,
      title,
      content,
      images: images || [],
      tags: tags || []
    });
    
    await post.save();
    
    const populatedPost = await Post.findById(post._id)
      .populate('author', 'phone personalInfo');
    
    res.json(populatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取帖子列表
exports.getPosts = async (req, res) => {
  try {
    const keyword = req.query.keyword;
    let query = { isDeleted: false };
    
    if (keyword && keyword.trim()) {
      const searchTerm = keyword.trim().toLowerCase();
      query.$or = [
        { title: { $regex: searchTerm, $options: 'i' } },
        { tags: { $in: [searchTerm] } },
        { 'author.personalInfo.name': { $regex: searchTerm, $options: 'i' } }
      ];
    }
    
    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .populate('author', 'phone personalInfo')
      .populate('likes', 'phone personalInfo')
      .populate('collects', 'phone personalInfo');
    
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取单个帖子
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'phone personalInfo')
      .populate('likes', 'phone personalInfo')
      .populate('collects', 'phone personalInfo')
      .populate('comments.author', 'phone personalInfo');
    
    if (!post || post.isDeleted) {
      return res.status(404).json({ msg: '帖子不存在' });
    }
    
    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 点赞帖子
exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post || post.isDeleted) {
      return res.status(404).json({ msg: '帖子不存在' });
    }
    
    // 检查是否已点赞
    if (post.likes.includes(req.user.id)) {
      // 取消点赞
      post.likes = post.likes.filter(
        like => like.toString() !== req.user.id
      );
    } else {
      // 添加点赞
      post.likes.push(req.user.id);
    }
    
    await post.save();
    
    const updatedPost = await Post.findById(post._id)
      .populate('author', 'phone personalInfo')
      .populate('likes', 'phone personalInfo');
    
    res.json(updatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 收藏帖子
exports.collectPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post || post.isDeleted) {
      return res.status(404).json({ msg: '帖子不存在' });
    }
    
    // 检查是否已收藏
    if (post.collects.includes(req.user.id)) {
      // 取消收藏
      post.collects = post.collects.filter(
        collect => collect.toString() !== req.user.id
      );
    } else {
      // 添加收藏
      post.collects.push(req.user.id);
    }
    
    await post.save();
    
    const updatedPost = await Post.findById(post._id)
      .populate('author', 'phone personalInfo')
      .populate('collects', 'phone personalInfo');
    
    res.json(updatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 举报帖子
exports.reportPost = async (req, res) => {
  const { reason } = req.body;
  
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post || post.isDeleted) {
      return res.status(404).json({ msg: '帖子不存在' });
    }
    
    // 检查是否已举报
    const alreadyReported = post.reports.find(
      report => report.user.toString() === req.user.id
    );
    
    if (alreadyReported) {
      return res.status(400).json({ msg: '您已举报过此帖子' });
    }
    
    // 添加举报
    post.reports.push({
      user: req.user.id,
      reason: reason || '其他原因'
    });
    
    // 如果举报次数超过3次，标记为被举报
    if (post.reports.length >= 3) {
      post.isReported = true;
    }
    
    await post.save();
    
    res.json({ msg: '举报成功，我们会尽快处理' });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 添加评论
exports.addComment = async (req, res) => {
  const { content } = req.body;
  
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post || post.isDeleted) {
      return res.status(404).json({ msg: '帖子不存在' });
    }
    
    post.comments.push({
      author: req.user.id,
      content
    });
    
    await post.save();
    
    const updatedPost = await Post.findById(post._id)
      .populate('comments.author', 'phone personalInfo');
    
    res.json(updatedPost.comments);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 删除帖子（作者或管理员）
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ msg: '帖子不存在' });
    }
    
    // 检查权限
    const user = await User.findById(req.user.id);
    if (post.author.toString() !== req.user.id && user.role !== 'admin') {
      return res.status(403).json({ msg: '没有权限删除此帖子' });
    }
    
    post.isDeleted = true;
    await post.save();
    
    res.json({ msg: '帖子已删除' });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取用户的帖子
exports.getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ 
      author: req.user.id,
      isDeleted: false 
    })
      .sort({ createdAt: -1 })
      .populate('author', 'phone personalInfo')
      .populate('likes', 'phone personalInfo')
      .populate('collects', 'phone personalInfo');
    
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取用户收藏的帖子
exports.getCollectedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ 
      collects: req.user.id,
      isDeleted: false 
    })
      .sort({ createdAt: -1 })
      .populate('author', 'phone personalInfo')
      .populate('likes', 'phone personalInfo')
      .populate('collects', 'phone personalInfo');
    
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 管理员：获取被举报的帖子
exports.getReportedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ isReported: true, isDeleted: false })
      .sort({ createdAt: -1 })
      .populate('author', 'phone personalInfo')
      .populate('reports.user', 'phone personalInfo');
    
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 管理员：忽略举报
exports.dismissReport = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ msg: '帖子不存在' });
    }
    
    post.isReported = false;
    post.reports = [];
    await post.save();
    
    res.json({ msg: '举报已忽略' });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取用户的所有评论
exports.getUserComments = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    
    // 获取所有未删除且有评论的帖子
    const posts = await Post.find({ 
      isDeleted: false,
      'comments.0': { $exists: true }
    })
      .select('_id title comments')
      .lean()
      .maxTimeMS(3000);
    
    // 提取用户评论
    const userId = req.user.id;
    let userComments = [];
    
    for (const post of posts) {
      if (post.comments && Array.isArray(post.comments)) {
        for (const comment of post.comments) {
          const authorId = comment.author;
          if (authorId && (authorId.toString() === userId || 
              (authorId._id && authorId._id.toString() === userId))) {
            userComments.push({
              _id: comment._id,
              content: comment.content,
              createdAt: comment.createdAt,
              post: {
                _id: post._id,
                title: post.title
              }
            });
          }
        }
      }
    }
    
    // 排序
    userComments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    const total = userComments.length;
    
    // 分页
    const paginatedComments = userComments.slice(skip, skip + limit);
    
    res.json({
      comments: paginatedComments,
      total,
      page,
      hasMore: paginatedComments.length === limit && (skip + limit) < total
    });
  } catch (error) {
    console.error('获取用户评论失败:', error);
    res.status(500).json({ msg: '服务器错误', error: error.message });
  }
};

// 删除评论
exports.deleteComment = async (req, res) => {
  const { postId, commentId } = req.params;
  
  try {
    const post = await Post.findById(postId);
    
    if (!post || post.isDeleted) {
      return res.status(404).json({ msg: '帖子不存在' });
    }
    
    const comment = post.comments.id(commentId);
    
    if (!comment) {
      return res.status(404).json({ msg: '评论不存在' });
    }
    
    const user = await User.findById(req.user.id);
    
    if (comment.author.toString() !== req.user.id && user.role !== 'admin') {
      return res.status(403).json({ msg: '没有权限删除此评论' });
    }
    
    comment.remove();
    await post.save();
    
    res.json({ msg: '评论已删除' });
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};
