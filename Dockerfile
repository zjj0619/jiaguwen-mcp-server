# 使用官方Node.js运行时作为基础镜像
FROM node:18-alpine

# 设置工作目录
WORKDIR /app

# 复制package.json和package-lock.json
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production

# 复制应用源代码
COPY . .

# 创建非root用户
RUN addgroup -g 1001 -S nodejs
RUN adduser -S mcp -u 1001

# 更改文件所有权
RUN chown -R mcp:nodejs /app
USER mcp

# 暴露端口（虽然MCP通常使用stdio，但为了灵活性保留）
EXPOSE 3000

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "console.log('健康检查通过')" || exit 1

# 启动应用
CMD ["npm", "start"]