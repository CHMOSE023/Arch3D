# Arch3D Editor

> 基于 **React** + Three.js 的现代 Web 3D 编辑器 (针对大型 BIM/CAD 项目进行了优化)

## 🚀 核心能力

### 核心功能

- ✅ 多格式支持：30+ 模型格式（GLTF/OBJ/FBX/GLB/RVT/IFC 等）
- ✅ BIM 模型轻量化展示（RVT/IFC）
- ✅ CAD 图纸解析（DWG/DXF）
- ✅ 场景分包存储与加载
- ✅ 动画编辑器

### 扩展能力

- 🧩 插件系统
- 📜 脚本运行时
- 💫 粒子系统
- ❄️ 天气系统
- ☁️ 云存储集成（又拍云 USS）
- 🎠 资源中心

### 即将到来

- 🚧 物理引擎支持
- 🚧 WebGPU 支持
- 🚧 数据组件（API/WebSocket）
- 🚧 低代码数据大屏
- 🚧 WebSocket 多人协作

## 🛠️ 技术栈

![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-r170-000000?logo=threedotjs)
![Cesium](https://img.shields.io/badge/Cesium-1.107.0-0133B4?logo=cesium)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-4.x-333333?logo=zustand&logoColor=white)
![React Query](https://img.shields.io/badge/React_Query-5.x-FF4154?logo=reactquery&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.x-CA4245?logo=reactrouter&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3.x-06B6D4?logo=tailwindcss&logoColor=white)

## 🏗️ Monorepo 架构 (使用 pnpm Workspaces)

项目采用分层 **Monorepo** 结构，通过 **pnpm Workspaces** 管理所有模块，确保核心逻辑与应用视图严格分离，实现高内聚、低耦合。

## 项目目录

```
/Arch3D
├── pnpm-workspace.yaml  # pnpm 工作区配置
├── package.json         # 根目录配置 (共享工具链，如 tsup, TypeScript)
├── /apps                # 核心产品和可部署应用 (消费 packages 层的模块)
│   ├── /editor          # 📦 (App) 编辑器主应用：基于 Vite + React，负责导入组件、路由配置和启动应用。
│   └── /sdk             # 📦 (Library) 核心 3D/GIS 渲染库：对外暴露 Viewport 组件和低层级 API。
|
├── /packages            # 存放内部共享和可复用的基础模块 (高内聚，使用 tsup/Rollup 构建)
│   ├── /state-core      # 📦 (逻辑) 核心状态管理 (**Zustand Store**)，定义 Scene, Object, History 状态。
│   ├── /three-widgets   # 📦 (组件) 通用 3D 控件/Helper (React 组件/Hooks for r3f)。
│   ├── /ui-kit          # 📦 (组件) 2D 基础 UI 库 (React Components + Tailwind CSS)。
│   ├── /utils           # 📦 (工具) 通用函数。
│  
│   # --- 核心能力模块 ---
│   ├── /asset-loader    # 📦 (服务) 统一资源加载器，处理 GLTF/OBJ/FBX 文件解析和数据转换。
│   ├── /bim-parser      # 📦 (服务) 专门处理 BIM (RVT/IFC) 文件的解析和数据转换。
│   ├── /cad-parser      # 📦 (服务) 专门处理 CAD (DWG/DXF) 文件的解析和数据转换。
│   ├── /plugin-system   # 📦 (逻辑) 插件系统核心逻辑 (负责插件注册、沙箱环境管理)。
│   ├── /script-runtime  # 📦 (服务) 脚本运行时和沙箱环境。
│   └── /storage-client  # 📦 (服务) 统一的云存储（又拍云）和本地存储接口 (结合 React Query 使用)。
└── /storage-client  # 📦 (服务) 统一的云存储（又拍云）和本地存储接口 (结合 React Query 使用)。

```

## 克隆项目

```
git clone https://github.com/CHMOSE023/Arch3D.git
```

## 项目构建

### 1.安装依赖

```
# 如果 pnpm 还没有安装，请运行此命令
npm install -g pnpm

# 在 Monorepo 根目录下运行此命令
pnpm install
```

### 2.构建 sdk

```
cd apps/sdk
pnpm run build
```

### 3.运行 editor

```
cd ../..
cd apps/editor
pnpm run dev --filter editor
```

### 4. Node 版本

```
nvm install 23
nvm use 23
node -v  # 确认是 23.x
```
