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

    const posts = await Post.find({ isDeleted: false }).populate('author', 'phone role').exec();
    
    console.log('数据库中的帖子数量:', posts.length);
    console.log('帖子列表:');
    posts.forEach((post, index) => {
      console.log(`${index + 1}. ${post.title} - 作者: ${post.author?.phone} - 创建时间: ${post.createdAt}`);
    });
    
    mongoose.disconnect();
  })
  .catch(err => console.error('数据库连接错误:', err));