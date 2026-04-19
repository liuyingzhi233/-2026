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

    // 定义图片映射（使用相对路径）
    const imageMapping = {
      '故宫建筑的文化内涵': ['华夏筑影/图片集/故宫.jpg'],
      '中国古代木构建筑的特点': ['主界面/阁楼.jpg'],
      '苏州园林的设计理念': ['华夏筑影/图片集/苏州园林.jpg'],
      '中国古塔的建筑艺术': ['华夏筑影/图片集/滕王阁.jpg'],
      '传统民居的地域特色': ['华夏筑影/图片集/平遥古城.jpg']
    };

    // 更新每个帖子的图片
    for (const [title, images] of Object.entries(imageMapping)) {
      const result = await Post.updateOne(
        { title: title, isDeleted: false },
        { $set: { images: images } }
      );
      console.log(`更新 "${title}": ${result.modifiedCount > 0 ? '成功' : '未找到'}`);
    }

    // 验证更新结果
    const posts = await Post.find({ isDeleted: false });
    console.log('\n更新后的帖子图片:');
    posts.forEach((post, index) => {
      console.log(`${index + 1}. ${post.title}`);
      console.log(`   图片: ${post.images?.join(', ') || '无'}`);
    });

    mongoose.disconnect();
  })
  .catch(err => console.error('数据库连接错误:', err));
