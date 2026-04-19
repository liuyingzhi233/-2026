# 使用 Node.js 官方镜像
FROM node:18-alpine

# 设置工作目录
WORKDIR /app

# 复制后端依赖文件
COPY backend/package*.json ./backend/

# 安装依赖
RUN cd backend && npm install --production

# 复制所有文件
COPY . .

# 暴露端口
EXPOSE 5000

# 启动命令
CMD ["node", "backend/server.js"]
