# feishunext - 飞书驱动的个人网站

基于 **Next.js + 飞书文档 + 飞书多维表格** 构建的个人网站模板，参考 notionnext 的实现模式。

## 📋 项目概述

你在飞书里维护内容（文档/表格），网站通过飞书开放平台 API 拉取并渲染成页面。无需代码开发，只需维护飞书内容，网站会自动同步更新。

## ✨ 特性

- **飞书文档支持**：支持飞书文档的 Markdown 转换和富文本渲染
- **飞书多维表格支持**：支持从多维表格获取文章和项目数据
- **响应式设计**：适配不同设备的屏幕尺寸
- **代码高亮**：支持代码块的语法高亮
- **Mermaid 图表**：支持 Mermaid 流程图和图表
- **图片处理**：支持飞书文档中的图片处理
- **SEO 优化**：完善的 SEO 配置
- **缓存策略**：优化的飞书 API 调用缓存
- **主题切换**：支持明暗主题切换

## 🛠️ 技术栈

- **前端框架**：Next.js 16.1.6
- **UI 框架**：Tailwind CSS 4
- **语言**：TypeScript
- **飞书 API**：飞书开放平台 API
- **部署平台**：Vercel
- **代码托管**：GitHub

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/your-username/feishunext.git
cd feishunext
```

### 2. 安装依赖

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### 3. 配置环境变量

把 `.env.example` 复制成 `.env.local`，并填入你的飞书应用信息：

```bash
cp .env.example .env.local
```

### 4. 运行开发服务器

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔧 环境变量配置

### 飞书应用配置

- **FEISHU_APP_ID**：飞书开放平台自建应用的 App ID
- **FEISHU_APP_SECRET**：飞书开放平台自建应用的 App Secret

### 飞书文档配置

- **FEISHU_ABOUT_DOC_TOKEN**：用于“关于”页的飞书文档 token（docx）

### 飞书多维表格配置

- **FEISHU_BLOG_BITABLE_APP_TOKEN**：博客列表的多维表格 App Token
- **FEISHU_BLOG_BITABLE_TABLE_ID**：博客列表的多维表格 Table ID
- **FEISHU_PROJECTS_BITABLE_APP_TOKEN**：项目列表的多维表格 App Token
- **FEISHU_PROJECTS_BITABLE_TABLE_ID**：项目列表的多维表格 Table ID

## 📝 飞书文档和多维表格使用指南

### 飞书文档（关于页）

1. 在飞书创建一个文档
2. 复制文档链接中的 token（例如：`https://bytedance.larkoffice.com/docx/{token}`）
3. 将 token 配置到 `FEISHU_ABOUT_DOC_TOKEN` 环境变量

### 飞书多维表格（博客列表）

1. 在飞书创建一个多维表格
2. 创建以下列：
   - **Title**：文章标题
   - **Summary**：文章摘要
   - **Url**：文章链接（可选）
   - **DocToken**：文章对应的飞书文档 token（可选）
   - **Date**：文章日期
   - **Tags**：文章标签（支持逗号分隔的字符串或数组）
3. 复制多维表格的 App Token 和 Table ID
4. 将它们配置到对应的环境变量

### 飞书多维表格（项目列表）

1. 在飞书创建一个多维表格
2. 创建以下列：
   - **Name**：项目名称
   - **Description**：项目描述
   - **Url**：项目链接（可选）
   - **Tags**：项目标签（支持逗号分隔的字符串或数组）
3. 复制多维表格的 App Token 和 Table ID
4. 将它们配置到对应的环境变量

## 📁 项目结构

```
feishunext/
├── public/              # 静态资源
├── src/
│   ├── app/             # Next.js App Router
│   │   ├── about/       # 关于页
│   │   ├── blog/        # 博客列表和详情页
│   │   ├── projects/    # 项目列表页
│   │   ├── search/      # 搜索页
│   │   ├── api/         # API 路由
│   │   ├── layout.tsx   # 布局组件
│   │   └── page.tsx     # 首页
│   ├── components/      # 通用组件
│   ├── lib/             # 工具函数和 API 调用
│   │   ├── feishu/      # 飞书相关工具
│   │   ├── markdown/    # Markdown 相关工具
│   │   └── content.ts   # 内容管理
│   └── styles/          # 样式文件
├── .env.example         # 环境变量示例
├── next.config.ts       # Next.js 配置
├── package.json         # 项目配置
└── README.md            # 项目文档
```

## 🚀 部署

### 部署到 Vercel

1. 登录 [Vercel](https://vercel.com/)
2. 点击 "New Project"，选择你的 GitHub 仓库
3. 配置环境变量（与 `.env.local` 相同）
4. 点击 "Deploy" 部署项目

### GitHub Actions 配置

可以配置 GitHub Actions 实现自动化部署：

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: vercel/action@v1
        with:
          token: ${{ secrets.VERCEL_TOKEN }}
          project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          org-id: ${{ secrets.VERCEL_ORG_ID }}
```

## 🔍 常见问题

### 1. 飞书 API 调用失败

- 检查飞书应用的权限设置
- 确保 `FEISHU_APP_ID` 和 `FEISHU_APP_SECRET` 配置正确
- 确保飞书应用已发布

### 2. 飞书文档渲染问题

- 确保飞书文档的格式正确
- 检查飞书文档的访问权限

### 3. 多维表格数据获取失败

- 确保多维表格的列名与代码中的映射一致
- 检查多维表格的访问权限

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

MIT License

## 🙏 致谢

- 参考了 [notionnext](https://github.com/lecepin/notionnext) 的实现模式
- 使用了 [feishu-docx](https://github.com/leolovelex/feishu-docx) 库进行飞书文档的 Markdown 转换

---

**享受使用 feishunext 构建你的个人网站！** 🎉
