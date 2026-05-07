# 🌍 WanderWise - AI 驱动的智慧旅行助手

WanderWise 是一款现代化的全栈旅行管理应用，利用 AI 技术为您提供无缝的行程规划、账单管理及旅行记忆分享体验。

## ✨ 核心特性

- 🤖 **AI 行程规划**：基于 Google Gemini Pro 的智能行程生成。
- 📊 **智能账单导入**：通过 AI 自动识别并分类微信/支付宝账单，轻松分账。
- 📸 **旅行故事发布**：实时调用摄像头拍摄并分享您的旅行瞬间。
- 📍 **精准定位**：集成设备 GPS 权限，记录您的足迹。
- ☁️ **云端同步**：基于 Supabase 的实时数据库，确保数据跨端同步。

## 🛠️ 技术栈

- **前端**: React 19, Vite, Tailwind CSS, Framer Motion, Lucide Icons
- **后端**: Node.js, Express, Google GenAI SDK
- **数据库/认证**: Supabase (PostgreSQL, RLS)
- **部署工具**: Git, GitHub

## 🚀 快速开始

### 1. 环境配置
在根目录创建 `.env` 文件，并配置以下密钥：
```env
GEMINI_API_KEY=你的_GEMINI_API_KEY
SUPABASE_URL=你的_SUPABASE_URL
SUPABASE_ANON_KEY=你的_SUPABASE_ANON_KEY
```

### 2. 数据库初始化
将 `supabase/schema.sql` 中的内容复制到 Supabase 的 SQL Editor 中运行。

### 3. 安装依赖
```bash
npm install
```

### 4. 运行项目
- **启动后端服务器**: `npm run server`
- **启动前端应用**: `npm run dev`

## 📂 目录结构
- `/src`: 前端 React 源代码
- `/server`: Express 后端 API
- `/supabase`: 数据库 Schema 及初始化 SQL
- `/types`: TypeScript 类型定义
