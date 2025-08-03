# 甲骨文MCP服务器

这是一个专门用于甲骨文研究和分析的MCP（Model Context Protocol）服务器，提供甲骨文识别、翻译、历史背景查询等功能。

## 功能特性

### 🔍 甲骨文分析
- **图片识别**：分析甲骨文图片，识别其中的文字
- **文字翻译**：将甲骨文翻译为现代中文
- **历史背景**：提供相关的历史文化信息

### 📚 数据库搜索
- **字符搜索**：在甲骨文数据库中搜索特定字符
- **含义查询**：根据含义查找相关甲骨文
- **朝代筛选**：按历史时期筛选结果

### 🎨 艺术创作
- **风格生成**：生成不同风格的甲骨文艺术作品描述
- **主题创作**：基于特定主题创作甲骨文艺术

## 安装和使用

### 前置要求
- Node.js 18.0.0 或更高版本
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 启动服务器
```bash
npm start
```

### 开发模式
```bash
npm run dev
```

## MCP工具列表

### 1. analyze_oracle_bone
分析甲骨文图片，识别其中的文字和含义。

**参数：**
- `image_path` (string, 必需): 甲骨文图片的路径或URL
- `analysis_type` (string, 可选): 分析类型
  - `character_recognition`: 文字识别
  - `historical_context`: 历史背景
  - `full_analysis`: 完整分析（默认）

### 2. search_oracle_database
在甲骨文数据库中搜索特定的文字或内容。

**参数：**
- `query` (string, 必需): 搜索关键词
- `search_type` (string, 可选): 搜索类型
  - `character`: 按字符搜索
  - `meaning`: 按含义搜索
  - `dynasty`: 按朝代搜索
  - `location`: 按地点搜索
- `limit` (number, 可选): 返回结果数量限制（默认10）

### 3. translate_oracle_text
翻译甲骨文文本为现代中文。

**参数：**
- `oracle_text` (string, 必需): 甲骨文文本
- `include_pronunciation` (boolean, 可选): 是否包含读音（默认false）

### 4. get_historical_context
获取甲骨文的历史背景和文化信息。

**参数：**
- `period` (string, 必需): 历史时期
  - `商朝`
  - `西周`
  - `春秋`
  - `战国`
- `topic` (string, 可选): 主题关键词

### 5. generate_oracle_art
生成甲骨文风格的艺术作品描述。

**参数：**
- `theme` (string, 必需): 艺术主题
- `style` (string, 可选): 艺术风格
  - `traditional`: 传统风格
  - `modern`: 现代风格
  - `abstract`: 抽象风格

## 配置示例

在您的MCP客户端配置中添加以下内容：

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

或者使用npx：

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

## 开发指南

### 项目结构
```
jiaguwen-mcp-server/
├── index.js          # 主服务器文件
├── package.json      # 项目配置
├── README.md         # 说明文档
├── test.js          # 测试文件
└── .gitignore       # Git忽略文件
```

### 添加新功能
1. 在 `setupToolHandlers()` 方法中添加新的工具定义
2. 实现对应的处理方法
3. 更新README文档

### 测试
```bash
npm test
```

## 贡献指南

欢迎提交Issue和Pull Request来改进这个项目。

### 提交规范
- 使用清晰的提交信息
- 遵循现有的代码风格
- 添加必要的测试

## 许可证

MIT License

## 联系方式

如有问题或建议，请通过GitHub Issues联系我们。

---

**注意：** 这是一个演示版本，实际的甲骨文识别和翻译功能需要集成专业的AI模型和数据库。