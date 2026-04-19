const mongoose = require('mongoose');
const Post = require('./models/Post');
const User = require('./models/User');

// 连接数据库
mongoose.connect('mongodb://localhost:27017/arch_culture', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// 古代建筑相关图片URL列表
const ancientArchitectureImages = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20palace%20architecture%20forbidden%20city%20beijing&image_size=landscape_16_9',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20temple%20architecture%20traditional%20wooden%20structure&image_size=landscape_16_9',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20garden%20architecture%20classical%20style&image_size=landscape_16_9',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20pagoda%20tower%20architecture&image_size=landscape_16_9',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20residential%20architecture%20traditional%20house&image_size=landscape_16_9'
];

async function addImagesToAdminPosts() {
  try {
    // 查找管理员用户
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      console.log('未找到管理员用户');
      return;
    }
    
    console.log('找到管理员:', admin.phone);
    
    // 查找管理员的帖子
    const adminPosts = await Post.find({ author: admin._id, isDeleted: false });
    console.log('管理员帖子数量:', adminPosts.length);
    
    // 为前5个帖子添加图片
    for (let i = 0; i < Math.min(adminPosts.length, 5); i++) {
      const post = adminPosts[i];
      const imageUrl = ancientArchitectureImages[i % ancientArchitectureImages.length];
      
      post.images = [imageUrl];
      await post.save();
      
      console.log(`为帖子 ${post.title} 添加了图片: ${imageUrl}`);
    }
    
    console.log('图片添加完成');
  } catch (error) {
    console.error('添加图片失败:', error);
  } finally {
    mongoose.disconnect();
  }
}

addImagesToAdminPosts();