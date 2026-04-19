const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/yingzaohuaxia')
  .then(async () => {
    const Post = mongoose.model('Post', new mongoose.Schema({
      title: String,
      content: String,
      images: [String],
      author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      createdAt: Date,
      isDeleted: Boolean
    }));

    const posts = await Post.find({ isDeleted: false });
    
    console.log('帖子图片信息:');
    posts.forEach((post, index) => {
      console.log(`${index + 1}. ${post.title}`);
      console.log(`   图片数量: ${post.images?.length || 0}`);
      if (post.images && post.images.length > 0) {
        post.images.forEach((img, i) => {
          console.log(`   图片${i + 1}: ${img}`);
        });
      } else {
        console.log(`   无图片`);
      }
      console.log('');
    });
    
    mongoose.disconnect();
  })
  .catch(err => console.error('数据库连接错误:', err));
