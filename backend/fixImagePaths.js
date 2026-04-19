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

    // 获取所有帖子
    const posts = await Post.find({ isDeleted: false });
    
    console.log('修复前的图片路径:');
    posts.forEach(post => {
      console.log(`${post.title}: ${post.images}`);
    });

    // 修复每个帖子的图片路径（将反斜杠替换为正斜杠）
    for (const post of posts) {
      if (post.images && post.images.length > 0) {
        const fixedImages = post.images.map(img => img.replace(/\\/g, '/'));
        await Post.updateOne(
          { _id: post._id },
          { $set: { images: fixedImages } }
        );
        console.log(`修复 "${post.title}": ${fixedImages}`);
      }
    }

    // 验证修复结果
    const updatedPosts = await Post.find({ isDeleted: false });
    console.log('\n修复后的图片路径:');
    updatedPosts.forEach(post => {
      console.log(`${post.title}: ${post.images}`);
    });

    mongoose.disconnect();
  })
  .catch(err => console.error('数据库连接错误:', err));
