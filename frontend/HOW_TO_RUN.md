# ⚡ 最简单的启动方式

## 问题说明
UniApp 项目需要特殊的编译工具。命令行方式需要安装大量依赖。

## ✅ 推荐方案：使用 HBuilderX（免费，3分钟搞定）

### 第1步：下载 HBuilderX
- 访问：https://www.dcloud.io/hbuilderx.html
- 选择"标准版"下载（约150MB）
- 解压即可使用，无需安装

### 第2步：打开项目
1. 启动 HBuilderX
2. 菜单栏：`文件` → `打开目录`
3. 选择：`C:\workspace\ai-yuqiu\frontend`

### 第3步：运行项目
1. 在左侧文件树中找到 `index.html`（如果没有请往下看）
2. 右键点击项目根目录
3. 选择 `运行` → `运行到浏览器` → `Chrome`
4. ✨ 项目自动启动！

### 如果没有 index.html
1. 右键项目根目录
2. 选择 `创建` → `Web项目`
3. 或者直接点击工具栏的"运行"按钮

---

## 🎯 另一个简单方案：直接预览静态版

如果你只想快速看效果，我可以创建一个独立的HTML预览版本，双击即可打开。

需要我创建吗？

---

## 🔧 方案三：完整的命令行配置（复杂）

如果你坚持使用命令行，需要安装完整的 UniApp CLI：

```bash
# 全局安装 Vue CLI
npm install -g @vue/cli

# 安装 UniApp 插件
npm install -D @dcloudio/uni-cli-shared
npm install -D @dcloudio/uni-template-compiler
npm install -D @dcloudio/vue-cli-plugin-uni
npm install -D @dcloudio/vue-cli-plugin-hbuilderx
npm install -D @dcloudio/webpack-uni-mp-loader
npm install -D @dcloudio/webpack-uni-pages-loader

# 然后运行
npm run dev:h5
```

但这样会安装很多依赖，不推荐初学者使用。

---

## 🌟 我的建议

**直接使用 HBuilderX**，因为：
1. ✅ 官方推荐工具
2. ✅ 无需配置依赖
3. ✅ 3分钟即可运行
4. ✅ 内置所有必要工具
5. ✅ 实时预览和调试

---

## 📞 需要帮助？

选择以下方式之一：

### A. 我使用 HBuilderX（推荐）
→ 下载后告诉我进度，我会指导你

### B. 我想要静态HTML预览版
→ 回复"创建预览版"，我立即创建

### C. 我必须用命令行
→ 回复"安装命令行"，我提供完整配置

---

**推荐：选择方案A（HBuilderX），最简单快速！** ✨
