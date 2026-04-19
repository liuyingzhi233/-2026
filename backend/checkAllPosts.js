const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/yingzaohuaxia')
  .then(async () => {
    const Post = mongoose.model('Post', new mongoose.Schema({
      title: String,
      content: String,
      author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      createdAt: Date,
      isDeleted: Boolean
    }));

    const User = mongoose.model('User', new mongoose.Schema({
      phone: String,
      role: String
    }));

    // 查询所有帖子，包括被删除的
    const allPosts = await Post.find({}).populate('author', 'phone role').exec();
    
    console.log('数据库中所有帖子数量（包括被删除的）:', allPosts.length);
    console.log('帖子列表:');
    allPosts.forEach((post, index) => {
      console.log(`${index + 1}. ${post.title} - 作者: ${post.author?.phone} - 创建时间: ${post.createdAt} - 是否删除: ${post.isDeleted}`);
    });
    
    mongoose.disconnect();
  })
  .catch(err => console.error('数据库连接错误:', err));