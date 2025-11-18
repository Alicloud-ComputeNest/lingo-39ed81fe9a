# 用户行为分析平台

这是一个现代化的用户行为分析平台，包含行为轨迹、转化漏斗和热力图等功能模块。该平台帮助产品经理和运营人员深入了解用户行为模式，优化产品体验。

## 项目结构

```
.
├── index.html                 # HTML入口文件
├── package.json               # 项目依赖配置
├── postcss.config.js          # PostCSS配置
├── tailwind.config.js         # Tailwind CSS配置
├── tsconfig.json              # TypeScript配置
├── tsconfig.node.json         # Node.js TypeScript配置
├── vite.config.ts             # Vite配置文件
├── src/
│   ├── main.tsx               # React应用入口
│   ├── index.css              # 全局样式文件
│   ├── mock.json              # 模拟数据
│   ├── App.tsx                # 主应用组件
│   └── components/
│       ├── Header/            # 页面头部组件
│       │   └── index.tsx
│       ├── Sidebar/           # 侧边栏组件
│       │   └── index.tsx
│       ├── SummaryCards/      # 数据概览卡片组件
│       │   └── index.tsx
│       ├── BehaviorTrail/     # 用户行为轨迹组件
│       │   └── index.tsx
│       ├── ConversionFunnel/  # 转化漏斗组件
│       │   └── index.tsx
│       └── Heatmap/           # 热力图组件
│           └── index.tsx
└── README.md                  # 项目说明文档
```

## 功能特性

1. **数据概览卡片** - 展示关键指标（访客数、转化率、会话时长、跳出率）
2. **用户行为轨迹** - 时间线形式展示用户在网站上的完整行为路径
3. **转化漏斗分析** - 可视化展示用户从访问到最终转化的过程
4. **点击热力图** - 可视化用户在页面上的点击热点区域
5. **响应式设计** - 适配不同屏幕尺寸的设备

## 技术栈

- React 18 with TypeScript
- Vite 构建工具
- Tailwind CSS 样式框架
- Recharts 图表库
- Lucide React 图标库

## 安装与运行

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm run dev
```

## 组件说明

### Header (src/components/Header/index.tsx)
页面顶部导航栏，包含搜索框和用户信息。

### Sidebar (src/components/Sidebar/index.tsx)
左侧导航菜单，提供各个功能模块的快速访问。

### SummaryCards (src/components/SummaryCards/index.tsx)
展示关键业务指标的卡片组件。

### BehaviorTrail (src/components/BehaviorTrail/index.tsx)
以时间线形式展示用户行为轨迹的组件。

### ConversionFunnel (src/components/ConversionFunnel/index.tsx)
使用柱状图展示转化漏斗的组件。

### Heatmap (src/components/Heatmap/index.tsx)
可视化用户点击热点区域的热力图组件。

## 数据结构

所有模拟数据存储在 `src/mock.json` 文件中，包含以下字段：
- behaviorTrail: 用户行为轨迹数据
- conversionFunnel: 转化漏斗数据
- heatmapData: 热力图坐标数据
- summaryStats: 概览统计数据