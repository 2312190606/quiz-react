# Quiz 后台管理系统

这是一个基于 React 和 Ant Design 开发的 Quiz 后台管理系统，包含用户管理和题目管理功能。

## 功能特点

- **用户管理**：用户列表展示、添加、编辑、删除、搜索功能
- **题目管理**：题目列表展示、添加、编辑、删除、搜索功能
- **登录系统**：简单登录验证
- **响应式设计**：适配不同屏幕尺寸

## 快速启动

### 1. 安装依赖
```bash
npm install
```

### 2. 启动开发服务器
```bash
npm start
```

应用将在浏览器中自动打开：http://localhost:3000

## 登录说明

- 在登录页面直接点击"登录"按钮即可进入系统
- 无需输入特定的用户名和密码

## 项目结构

```
src/
├── components/          # 组件目录
│   ├── LoginView.jsx   # 登录页面
│   ├── UserView.jsx    # 用户管理页面
│   └── QuestionView.jsx # 题目管理页面
├── utils/
│   └── mockData.js     # 模拟数据
├── App.js              # 主应用组件
├── App.css             # 样式文件
└── index.js            # 应用入口
```

## 技术栈

- React 18
- Ant Design 5 (UI组件库)
- React Router 6 (路由管理)

## 注意事项

- 所有数据均为前端模拟，刷新页面会重置
- 不支持持久化存储
- 适合学习和演示使用

## 构建生产版本

```bash
npm run build
```

构建的文件将生成在 `build` 目录中。