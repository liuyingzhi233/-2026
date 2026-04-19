const mongoose = require('mongoose');
const Post = require('./models/Post');
const User = require('./models/User');
require('dotenv').config();

// 连接数据库
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// 古代建筑相关帖子内容
const adminPosts = [
  {
    title: '故宫建筑的文化内涵',
    content: '故宫是中国明清两代的皇家宫殿，旧称紫禁城，位于北京中轴线的中心。它是中国古代宫廷建筑之精华，无与伦比的艺术珍宝，也是世界上现存规模最大、保存最为完整的木质结构古建筑之一。',
    tags: ['故宫', '皇家建筑', '文化遗产']
  },
  {
    title: '中国古代木构建筑的特点',
    content: '中国古代木构建筑以木材为主要建筑材料，采用榫卯结构，具有抗震性能好、施工速度快、易于维修等特点。这种建筑形式体现了中国古代工匠的智慧和技术水平。',
    tags: ['木构建筑', '传统工艺', '建筑技术']
  },
  {
    title: '苏州园林的设计理念',
    content: '苏州园林是中国古典园林的杰出代表，以小巧玲珑、精致典雅著称。其设计理念强调自然与人工的和谐统一，通过借景、对景、框景等手法创造出意境深远的空间。',
    tags: ['苏州园林', '园林设计', '古典美学']
  },
  {
    title: '中国古塔的建筑艺术',
    content: '中国古塔是中国古代建筑的重要组成部分，具有宗教、风水、导航等多种功能。从楼阁式塔到密檐式塔，从木塔到砖塔，不同类型的古塔展现了中国古代建筑的多样性。',
    tags: ['古塔', '宗教建筑', '建筑艺术']
  },
  {
    title: '传统民居的地域特色',
    content: '中国传统民居因地域不同而呈现出丰富的多样性，如北京的四合院、福建的土楼、云南的干栏式建筑等。这些民居反映了当地的自然环境、生活方式和文化传统。',
    tags: ['传统民居', '地域文化', '建筑特色']
  }
];

// 古代建筑相关图片URL列表
const ancientArchitectureImages = [
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20palace%20architecture%20forbidden%20city%20beijing&image_size=landscape_16_9',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20temple%20architecture%20traditional%20wooden%20structure&image_size=landscape_16_9',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20garden%20architecture%20classical%20style&image_size=landscape_16_9',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20pagoda%20tower%20architecture&image_size=landscape_16_9',
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20residential%20architecture%20traditional%20house&image_size=landscape_16_9'
];

async function createAdminPosts() {
  try {
    // 查找管理员用户
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      console.log('未找到管理员用户');
      return;
    }
    
    console.log('找到管理员:', admin.phone);
    
    // 为管理员创建5个帖子
    for (let i = 0; i < adminPosts.length; i++) {
      const postData = adminPosts[i];
      const imageUrl = ancientArchitectureImages[i];
      
      const post = new Post({
        author: admin._id,
        title: postData.title,
        content: postData.content,
        tags: postData.tags,
        images: [imageUrl]
      });
      
      await post.save();
      console.log(`创建帖子 ${postData.title} 并添加了图片`);
    }
    
    console.log('\n✅ 管理员帖子创建完成！');
  } catch (error) {
    console.error('创建帖子失败:', error);
  } finally {
    mongoose.disconnect();
  }
}

createAdminPosts();