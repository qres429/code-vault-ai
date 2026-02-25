# CodeVault AI - 智能代码知识库

## 项目简介

面向开发者的智能代码笔记管理工具，支持代码片段自动提取、智能标签分类、语义搜索、文档关联和AI辅助注释生成。

## 技术栈

- **前端**: React 18 + TypeScript + Tailwind CSS + Monaco Editor
- **后端**: Node.js + Express + PostgreSQL + pgvector
- **认证**: JWT
- **部署**: Docker

## 核心功能

1. 代码片段 CRUD + 语法高亮
2. 智能标签系统
3. 语义搜索（向量检索）
4. AI 辅助功能（注释、优化、解释）
5. 项目/仓库管理
6. 文档管理
7. 用户系统 + 团队协作

## 快速开始

```bash
# 安装依赖
cd frontend && npm install
cd ../backend && npm install

# 配置环境
cp backend/.env.example backend/.env
# 编辑 .env 填入数据库和AI配置

# 启动开发服务器
# 终端1: 后端
cd backend && npm run dev

# 终端2: 前端
cd frontend && npm run dev
```

## API 文档

详见 [API.md](./backend/API.md)

## License

MIT
