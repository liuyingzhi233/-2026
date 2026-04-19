const Building = require('../models/Building');

// 获取所有建筑信息
exports.getBuildings = async (req, res) => {
  try {
    const buildings = await Building.find();
    res.json(buildings);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 获取单个建筑信息
exports.getBuilding = async (req, res) => {
  try {
    const building = await Building.findById(req.params.id);
    if (!building) {
      return res.status(404).json({ msg: '建筑信息不存在' });
    }
    res.json(building);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};

// 添加建筑信息
exports.addBuilding = async (req, res) => {
  const { name, type, description, imageUrl, history } = req.body;
  
  try {
    const newBuilding = new Building({
      name, type, description, imageUrl, history
    });
    await newBuilding.save();
    res.json(newBuilding);
  } catch (error) {
    console.error(error);
    res.status(500).send('服务器错误');
  }
};