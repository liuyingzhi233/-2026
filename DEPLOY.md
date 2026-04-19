# 营造华夏——项目部署指南

本项目包含 Node.js 后端及前端静态资源，支持“一体化部署”。

## 1. 环境准备
- **Node.js**: v14+ (推荐最新 LTS)
- **MongoDB**: v4.4+ (本地或远程连接均可)

## 2. 快速启动 (本地)
1. 进入后端目录：`cd backend`
2. 安装依赖：`npm install`
3. 配置环境变量：修改 `.env` 文件
   - `MONGO_URI`: MongoDB 连接字符串
   - `JWT_SECRET`: 登录签名密钥 (生产环境务必修改)
   - `DOUBAO_API_KEY`: 豆包 AI 密钥 (可选)
4. 启动服务：`npm start`
5. 访问地址：`http://localhost:5000`

## 3. 分享给他人 (内网穿透)
如果要在没有云服务器的情况下让朋友访问，可以使用内网穿透：
1. 在项目根目录运行：`npx localtunnel --port 5000`
2. 获取生成的 `https://xxxx.loca.lt` 链接。
3. 第一次打开时，系统会提示输入 **Endpoint IP**，请输入你电脑的公网 IP。

## 4. 线上部署 (云服务器)
1. **代码同步**: 将整个项目上传至服务器。
2. **端口转发**: 建议使用 Nginx 将 80/443 端口转发到 Node 的 5000 端口。
3. **安全组**: 确保服务器安全组已放行对应端口。
4. **持久化**: 建议使用 `pm2` 启动项目：`pm2 start server.js --name yingzao`

## 5. 零成本永久部署 (推荐：Render + MongoDB Atlas)

如果你想让项目永久在线且完全免费，请按照以下步骤操作：

### 第一步：准备数据库 (MongoDB Atlas)
1. 访问 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) 注册账号。
2. 创建一个免费的 Shared Cluster。
3. 在 **Network Access** 中添加 `0.0.0.0/0` (允许所有 IP 访问)。
4. 在 **Database Access** 中创建一个用户并记住密码。
5. 点击 **Connect** -> **Connect your application**，获取连接字符串 (MONGO_URI)。
6. 建议把连接串补成 `...mongodb.net/yingzao?retryWrites=true&w=majority`，避免默认写入测试库。

### 第二步：上传代码到 GitHub
1. 在 GitHub 上创建一个新的私有/公开仓库。
2. 在本地执行：
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git branch -M main
   git remote add origin 你的仓库地址
   git push -u origin main
   ```

### 第三步：关联 Render 部署
1. 登录 [Render](https://render.com/) 并关联 GitHub。
2. 点击 **New** -> **Web Service**，选择你的仓库；仓库根目录已有 `render.yaml`，Render 会自动识别大部分配置。
3. 配置如下：
   - **Runtime**: `Node`
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `node backend/server.js`
4. 在 **Environment Variables** 中添加：
   - `MONGO_URI`: (你在第一步获取的字符串)
   - `JWT_SECRET`: (随机长字符串)
   - `PORT`: `5000`
   - `DOUBAO_API_KEY`: (如需 AI 功能再填)
5. 点击 **Deploy**。完成后，你会得到一个 `https://xxx.onrender.com` 的永久链接。

### 第四步：环境变量参考
- 可参考 `backend/.env.example`
- 不要把真实 `.env` 提交到 GitHub

## 6. EdgeOne Pages 部署前端

如果你想把前端页面部署到 EdgeOne Pages，可以使用当前仓库直接发布静态页面。

1. 在 EdgeOne Pages 中导入 Git 仓库。
2. 选择仓库 `liuyingzhi233/-2026`。
3. 构建配置建议：
   - Build Command: 留空，或填写 `echo skip build`
   - Output Directory: `.`
4. 项目根目录已提供 `index.html`，访问根域名会自动跳转到主页面。
5. 如果后端仍然部署在 Render 等其他域名，请修改根目录下的 `api-config.js`：
   ```js
   window.API_URL = 'https://你的后端域名/api';
   ```
6. 重新提交后，EdgeOne Pages 会自动重新部署。

## 7. 前端 API 配置
本项目前端已优化为**自动识别环境**。
- `api.js` 会自动根据当前访问的域名去寻找 `/api` 接口。
- **无需手动修改 localhost 地址**，直接部署即可运行。
