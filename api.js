// ============================================
// 这个文件是"电话本"，告诉前端怎么联系后端
// ============================================

// 后端服务器的地址（就像电话号码）
const API_URL = (window.API_URL || `${location.origin}/api`);

// 这个函数用来"打电话"给后端
async function request(endpoint, method = 'GET', data = null) {
  // 准备"信封"（请求头）
  const headers = {
    'Content-Type': 'application/json'
  };
  
  // 如果有"通行证"（token），一起带上
  const token = localStorage.getItem('token');
  if (token) {
    headers['x-auth-token'] = token;
  }
  
  // 准备"包裹"（请求配置）
  const config = {
    method: method,  // GET（获取）、POST（发送）、PUT（修改）
    headers: headers
  };
  
  // 如果有"信件内容"（数据），放进包裹
  if (data) {
    config.body = JSON.stringify(data);
  }
  
  try {
    // 开始"打电话"（发送请求）
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const result = await response.json();
    
    // 如果"电话"打不通（请求失败）
    if (!response.ok) {
      throw new Error(result.msg || '请求失败');
    }
    
    return result;  // 返回"对方的回复"
  } catch (error) {
    console.error('出错了:', error);
    throw error;
  }
}

// ============================================
// 下面是为不同功能准备的"快捷拨号"
// ============================================

// 登录注册相关的"电话"
const authAPI = {
  // 注册新用户
  register: (phone, password) => request('/auth/register', 'POST', { phone, password }),
  // 登录
  login: (phone, password) => request('/auth/login', 'POST', { phone, password })
};

// 用户信息相关的"电话"
const userAPI = {
  // 获取用户信息
  getInfo: () => request('/user/me'),
  // 更新用户信息
  updateInfo: (data) => request('/user/update', 'PUT', data)
};

// 建筑信息相关的"电话"
const buildingAPI = {
  // 获取所有建筑
  getAll: () => request('/building'),
  // 获取单个建筑
  getOne: (id) => request(`/building/${id}`),
  // 添加建筑
  add: (data) => request('/building', 'POST', data)
};
