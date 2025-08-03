# 甲骨文MCP服务器 - GitHub部署指南

## 项目已准备就绪！

您的甲骨文MCP服务器项目已经完全准备好部署到GitHub。以下是完整的部署步骤：

## 📁 项目文件清单

✅ `package.json` - 项目配置和依赖
✅ `index.js` - 主服务器文件
✅ `README.md` - 详细文档
✅ `test.js` - 测试文件
✅ `Dockerfile` - Docker容器化配置
✅ `.gitignore` - Git忽略文件
✅ `.github/workflows/deploy.yml` - GitHub Actions自动化部署

## 🚀 部署到GitHub步骤

### 1. 在GitHub上创建仓库
1. 访问 https://github.com/new
2. 仓库名称：`jiaguwen-mcp-server`
3. 描述：`甲骨文MCP服务器 - 提供甲骨文识别、解析和研究功能`
4. 选择 Public（公开）
5. **不要**勾选 "Add a README file"（我们已经有了）
6. 点击 "Create repository"

### 2. 推送代码到GitHub
在当前目录执行以下命令（替换 YOUR_USERNAME 为您的GitHub用户名）：

```bash
# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/jiaguwen-mcp-server.git

# 推送代码
git push -u origin main
```

### 3. 验证部署
访问您的GitHub仓库页面，确认所有文件都已上传成功。

## 🔧 使用MCP服务器

### 本地安装
```bash
# 克隆仓库
git clone https://github.com/YOUR_USERNAME/jiaguwen-mcp-server.git
cd jiaguwen-mcp-server

# 安装依赖
npm install

# 启动服务器
npm start
```

### NPM包安装（推荐）
如果您将包发布到NPM，用户可以直接使用：
```bash
npx jiaguwen-mcp-server
```

### MCP客户端配置
在您的MCP客户端配置文件中添加：

```json
{
  "mcpServers": {
    "jiaguwen-mcp-server": {
      "command": "npx",
      "args": ["-y", "jiaguwen-mcp-server"],
      "env": {}
    }
  }
}
```

或者本地路径：
```json
{
  "mcpServers": {
    "jiaguwen-mcp-server": {
      "command": "node",
      "args": ["path/to/jiaguwen-mcp-server/index.js"],
      "env": {}
    }
  }
}
```

## 🐳 Docker部署

### 构建Docker镜像
```bash
docker build -t jiaguwen-mcp-server .
```

### 运行容器
```bash
docker run -it jiaguwen-mcp-server
```

## 🤖 GitHub Actions自动化

项目已配置GitHub Actions，将自动：
- ✅ 运行测试
- ✅ 检查代码格式
- ✅ 构建Docker镜像
- ✅ 发布到GitHub Container Registry

## 📦 发布到NPM（可选）

如果您想将包发布到NPM：

1. 登录NPM：
```bash
npm login
```

2. 发布包：
```bash
npm publish
```

3. 启用GitHub Actions中的NPM发布：
   - 在GitHub仓库设置中添加 `NPM_TOKEN` secret
   - 修改 `.github/workflows/deploy.yml` 中的 `if: false` 为 `if: true`

## 🛠️ 可用的MCP工具

您的服务器提供以下5个工具：

1. **analyze_oracle_bone** - 分析甲骨文图片
2. **search_oracle_database** - 搜索甲骨文数据库
3. **translate_oracle_text** - 翻译甲骨文文本
4. **get_historical_context** - 获取历史背景
5. **generate_oracle_art** - 生成艺术作品描述

## 📞 支持

- GitHub Issues: https://github.com/YOUR_USERNAME/jiaguwen-mcp-server/issues
- 文档: README.md
- 测试: `npm test`

---

🎉 **恭喜！您的甲骨文MCP服务器已准备好部署到GitHub！**

只需按照上述步骤创建GitHub仓库并推送代码即可。