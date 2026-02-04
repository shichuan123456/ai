# 静态资源说明

本文件夹用于存放项目所需的静态资源（图片、图标等）。

## 📁 需要的资源文件结构

```
static/
├── tabbar/
│   ├── home.png              # 首页-未选中
│   ├── home-active.png       # 首页-已选中
│   ├── video.png             # 视频-未选中
│   ├── video-active.png      # 视频-已选中
│   ├── training.png          # 训练-未选中
│   ├── training-active.png   # 训练-已选中
│   ├── community.png         # 社区-未选中
│   ├── community-active.png  # 社区-已选中
│   ├── user.png              # 用户-未选中
│   └── user-active.png       # 用户-已选中
│
├── icons/
│   ├── logo.png              # 应用logo
│   ├── splash.png            # 启动屏
│   └── ...
│
└── images/
    ├── background.png        # 背景图
    ├── banner.png            # 顶部banner
    └── ...
```

## 🎨 图标规格

### TabBar图标
- 尺寸：81×81 px（推荐）
- 格式：PNG（需透明背景）
- 要求：
  - 未选中版本：灰色 (#999999)
  - 已选中版本：蓝色 (#667eea)

### Logo图标
- 尺寸：192×192 px（最小）或 512×512 px（推荐）
- 格式：PNG
- 带透明背景

### 启动屏
- 尺寸：1242×2208 px（iPhone）或 1080×1920 px（Android）
- 格式：PNG/JPG

## 📝 临时方案

当前项目在以下位置使用了占位图片：

```
https://via.placeholder.com/XXxYY
```

这是在线占位符服务，用于MVP快速开发。**生产环境请替换为实际资源**。

## 🚀 如何替换

### 方法1：添加本地资源
1. 在 `static/tabbar/` 文件夹下添加 `home.png` 等文件
2. 在代码中修改路径：
```javascript
// 从
"iconPath": "https://via.placeholder.com/81x81",
// 改为
"iconPath": "/static/tabbar/home.png",
```

### 方法2：使用CDN资源
```javascript
"iconPath": "https://your-cdn.com/icons/home.png",
```

## 🎯 设计建议

### 颜色方案
- **主色**：#667eea (深蓝)
- **辅助色**：#764ba2 (紫色)
- **文字**：#333333 (深灰)
- **背景**：#f8f8f8 (浅灰)

### 字体
- 中文：微软雅黑 / 思源黑体
- 英文：Roboto / Open Sans

---

**提示**：如您没有设计师，可以使用以下工具：
- [Icons8](https://icons8.com/) - 免费图标库
- [Unsplash](https://unsplash.com/) - 免费图片
- [Canva](https://www.canva.com/) - 在线设计工具
- [Figma](https://www.figma.com/) - 协作设计平台
