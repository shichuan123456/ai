# 羽翼智能 - MVP 前端项目

🏸 AI智能羽毛球私教平台 - MVP阶段前端实现

## 📦 项目结构

```
frontend/
├── pages/                    # 页面组件
│   ├── home/               # 首页
│   ├── video/              # 视频分析页面
│   ├── training/           # 训练计划页面
│   ├── community/          # 社区打卡页面
│   ├── venue/              # 场馆预订页面
│   └── user/               # 个人中心页面
├── components/             # 可复用组件（待开发）
├── store/                  # Vuex状态管理
├── utils/                  # 工具函数（API服务）
├── static/                 # 静态资源
├── App.vue                 # 根组件
├── main.js                 # 入口文件
├── manifest.json           # UniApp配置
├── pages.json              # 页面路由配置
└── package.json            # 依赖配置
```

## 🚀 快速开始

### 环境要求
- Node.js 12+
- npm 或 yarn
- HBuilderX（推荐）或 VS Code + UniApp插件

### 安装依赖

```bash
cd frontend
npm install
```

### 本地运行

#### 方式一：使用HBuilderX（推荐）
1. 打开 HBuilderX
2. 选择 `文件` → `打开文件夹` → 选择 `frontend` 目录
3. 右键 `manifest.json` → `真机运行` 或 `运行到浏览器`

#### 方式二：命令行运行

```bash
# 运行到H5网页
npm run dev:h5

# 运行到微信小程序
npm run dev:mp-weixin

# 打包生产版本
npm run build:h5
```

访问 `http://localhost:8080` 查看项目

## 🎯 核心功能展示

### ✅ 已完成

#### 首页 (pages/home/index.vue)
- 用户信息卡片
- 能力雷达图展示
- 快速入口导航
- 最近分析记录

#### 视频分析 (pages/video/index.vue)
- 视频上传选择
- 动作类型选择（杀球、高远球、吊球、放网、挑球等）
- Mock数据模拟分析过程
- 分析结果展示
- 问题标签展示

#### 训练计划 (pages/training/index.vue)
- 进行中的训练计划列表
- 进度可视化
- 训练计划生成器
  - 水平选择
  - 目标选择
  - 周训练天数
  - 单次训练时长
- Mock数据支持

#### 社区打卡 (pages/community/index.vue)
- 动态流展示
- 用户点赞互动
- 打卡记录日历
- 连续打卡天数显示
- 发布按钮入口

#### 场馆预订 (pages/venue/index.vue)
- 场馆列表展示
- 场馆信息卡片
  - 距离、评分、价格等
  - 评论数展示
  - 预订按钮
- 排序功能
- 快速约球入口

#### 个人中心 (pages/user/index.vue)
- 用户头像和信息
- 数据统计卡片
- 能力评估进度条
- 功能菜单
- 设置菜单
- 退出登录

### ⏳ 待开发

- [ ] 视频分析详情页 (pages/video/analysis.vue)
- [ ] 训练计划详情页 (pages/training/detail.vue)
- [ ] 场馆详情页 (pages/venue/detail.vue)
- [ ] 可复用组件库
- [ ] 实际后端接口集成
- [ ] 登录注册页面
- [ ] 支付集成
- [ ] 推送通知

## 🎨 设计细节

### 色系
- **主色**：#667eea (深蓝)
- **辅助色**：#764ba2 (紫色)
- **成功色**：#52c41a
- **警告色**：#faad14
- **错误色**：#f5222d

### 交互
- 底部标签栏导航（5个主要页面）
- 平滑的页面过渡动画
- 实时反馈（Toast通知）
- 悬浮操作按钮（社区发布）

## 📱 多端支持

该项目使用UniApp框架，支持以下平台：

| 平台 | 支持状态 | 说明 |
|-----|--------|------|
| iOS App | ✅ 支持 | 需Apple开发者账号 |
| Android App | ✅ 支持 | 支持各大应用市场 |
| H5网页 | ✅ 支持 | 实时开发预览 |
| 微信小程序 | ✅ 支持 | 需要微信公众平台 |
| 支付宝小程序 | ✅ 支持 | 需要支付宝小程序 |

## 🔗 Mock数据说明

当前所有数据都使用Mock模拟，存储在：
- `store/index.js` - Vuex状态管理中的Mock初始数据
- 各页面组件中的本地data

**后期集成真实后端时**，只需在 `utils/api.js` 中替换实际的API调用即可。

## 📝 开发指南

### 添加新页面

1. 在 `pages` 文件夹下创建新目录
2. 创建 `index.vue` 文件
3. 在 `pages.json` 中添加路由配置

### 添加新组件

1. 在 `components` 文件夹下创建组件
2. 在页面中导入使用

### 修改样式

- 全局样式：`App.vue` 中的 `<style>` 块
- 组件样式：各组件文件中的 `<style scoped>`
- 使用SCSS语法（需已安装sass依赖）

### 更新Mock数据

编辑 `store/index.js` 或各页面的 `data()` 函数

## 🐛 常见问题

### Q: 如何修改顶部导航栏样式？
A: 编辑 `pages.json` 中的 `globalStyle` 或对应页面的 `style` 属性

### Q: 如何添加新的tabBar页面？
A: 在 `pages.json` 中修改 `tabBar.list` 数组

### Q: 如何使用真实API接口？
A: 修改 `utils/api.js` 中的请求方法，将Mock数据替换为实际API调用

## 🚀 下一步开发计划

1. **后端集成**
   - 连接真实API服务器
   - 实现用户认证
   - 视频上传功求

2. **功能完善**
   - 实现所有详情页面
   - 添加支付功能
   - 集成实时通知

3. **性能优化**
   - 图片懒加载
   - 列表虚拟滚动
   - 缓存策略

4. **小程序发布**
   - 微信小程序部署
   - 支付宝小程序部署
   - 应用市场上线

## 📚 参考资源

- [UniApp官方文档](https://uniapp.dcloud.net.cn/)
- [Vue 2 文档](https://vue2.vuejs.org/v2/guide/)
- [Vuex文档](https://vuex.vuejs.org/zh/)

## 📄 许可证

MIT

## 👥 联系我们

- 项目主页：https://yuqiu.app
- 反馈Issues：GitHub Issues

---

**快乐打球！🏸**
