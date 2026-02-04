# 🚀 快速启动指南

## 无需安装，立即预览！

### 方法一：使用HBuilderX（最简单）⭐ 推荐

1. **下载HBuilderX**
   - 访问 https://www.dcloud.io/hbuilderx.html
   - 下载标准版或完整版

2. **打开项目**
   - 启动HBuilderX
   - 点击 `文件` → `打开文件夹`
   - 选择 `frontend` 文件夹

3. **运行到浏览器**
   - 在左侧菜单栏右键 `manifest.json`
   - 选择 `运行` → `运行到浏览器` → `Chrome`
   - 自动打开浏览器，即可看到项目效果

4. **实时编辑**
   - 修改任何 `.vue` 文件后，浏览器会自动刷新
   - 在HBuilderX的控制台查看错误信息

---

### 方法二：使用VS Code（需要配置）

1. **安装VS Code**
   - 访问 https://code.visualstudio.com/

2. **安装插件**
   - 搜索并安装 `uni-create-view`
   - 搜索并安装 `Vetur` (Vue支持)
   - 搜索并安装 `Prettier` (代码格式化)

3. **打开终端**
   ```bash
   cd frontend
   ```

4. **安装依赖**
   ```bash
   npm install
   # 或使用 yarn
   yarn install
   ```

5. **启动开发服务器**
   ```bash
   npm run dev:h5
   ```

6. **打开浏览器**
   - 访问 http://localhost:8080
   - 享受实时热重载！

---

### 方法三：在线演示（无需本地环境）

**即将上线**：http://demo.yuqiu.app

---

## 📋 项目功能演示路线

首次启动后，建议按照以下顺序体验各功能：

### 1️⃣ 首页 (Home)
- 查看用户信息和能力评分
- 点击快速入口卡片进入各个功能

### 2️⃣ 视频分析
- 点击"上传分析"选项卡
- 选择要分析的动作类型
- 选择视频文件（会模拟分析过程）
- 查看分析结果

### 3️⃣ 训练计划
- 查看"进行中"的训练计划列表
- 切换到"生成计划"选项卡
- 选择水平、目标、训练频率
- 点击"生成训练计划"

### 4️⃣ 社区打卡
- 浏览"动态"中的用户分享
- 点击👍按钮进行点赞
- 切换到"我的打卡"查看连续打卡天数

### 5️⃣ 场馆预订
- 浏览附近的羽毛球场馆
- 查看场馆评分和距离
- 点击"预订"按钮（功能开发中）

### 6️⃣ 个人中心
- 查看个人数据统计
- 浏览能力评估进度条
- 体验菜单导航

---

## 🎯 关键文件说明

| 文件 | 说明 |
|-----|------|
| `pages.json` | 路由配置、底部tabBar配置 |
| `manifest.json` | UniApp应用配置 |
| `App.vue` | 根组件、全局样式 |
| `store/index.js` | Vuex状态管理、Mock数据 |
| `utils/api.js` | API服务封装 |
| `pages/*/index.vue` | 各页面组件 |

---

## 🔧 常用开发命令

### HBuilderX中
- `Ctrl+S` 保存文件 → 浏览器自动刷新
- `F12` 打开浏览器开发者工具
- `Ctrl+` / `Ctrl+-` 放大/缩小

### 命令行中
```bash
# 开发模式（H5）
npm run dev:h5

# 生产打包（H5）
npm run build:h5

# 编译到微信小程序
npm run dev:mp-weixin

# 编译到支付宝小程序
npm run dev:mp-alipay
```

---

## 🐛 遇到问题？

### 问题1：HBuilderX中项目不显示代码补全
**解决**：
1. 项目根目录下应该有 `manifest.json`
2. 如果没有，复制本目录下的 `manifest.json` 到项目根目录

### 问题2：浏览器显示空白或错误
**解决**：
1. 按F12打开开发者工具查看控制台错误
2. 检查网络请求（Network标签）
3. 尝试清除浏览器缓存并刷新（Ctrl+Shift+Delete 然后 Ctrl+F5）

### 问题3：npm install 失败
**解决**：
```bash
# 清除npm缓存
npm cache clean --force

# 使用cnpm（中国用户）
npm install -g cnpm --registry=https://registry.npmmirror.com
cnpm install
```

### 问题4：端口8080已被占用
**解决**：
在 `package.json` 中修改端口号，或终止占用该端口的进程

---

## 💡 开发小技巧

### 1. 快速导航
- 点击底部 5 个 Tab 快速切换页面
- 每个页面都有内部导航

### 2. 数据修改
- 修改 `store/index.js` 可以改变全局Mock数据
- 修改各页面的 `data()` 可以改变本地Mock数据

### 3. 样式调整
- 全局色系定义在 `App.vue` 中
- 单个页面使用 `<style scoped>` 隔离样式
- 支持SCSS语法（变量、嵌套等）

### 4. 添加新页面
```
1. 创建新文件夹：pages/mypage/
2. 创建 index.vue 文件
3. 在 pages.json 中添加路由
4. 如需显示在tabBar，修改 pages.json 中的 tabBar.list
```

---

## 📊 项目结构速览

```
frontend/
├── pages/
│   ├── home/index.vue           ← 首页
│   ├── video/index.vue          ← 视频分析
│   ├── training/index.vue       ← 训练计划
│   ├── community/index.vue      ← 社区打卡
│   ├── venue/index.vue          ← 场馆预订
│   ├── user/index.vue           ← 个人中心
│   └── [其他详情页]
├── components/                  ← 可复用组件（待完善）
├── store/index.js               ← 状态管理 & Mock数据
├── utils/api.js                 ← API服务
├── static/                      ← 图片和资源
├── App.vue                      ← 根组件
├── main.js                      ← 入口
├── manifest.json                ← 配置文件
├── pages.json                   ← 路由配置
└── package.json                 ← 依赖
```

---

## 🎉 下一步

- [ ] 修改Mock数据体验不同的场景
- [ ] 添加新的页面功能
- [ ] 集成真实后端API
- [ ] 打包发布到应用市场

---

**祝您开发愉快！如有问题欢迎反馈。** 🎯
