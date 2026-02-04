const express = require('express');
const path = require('path');
const app = express();
const PORT = 8080;

// 静态文件服务
app.use(express.static(__dirname));

// 首页路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo.html'));
});

// API Mock数据
app.get('/api/user', (req, res) => {
  res.json({
    code: 200,
    data: {
      id: '1',
      username: '张三',
      avatar: 'https://via.placeholder.com/100',
      level: 'intermediate',
      experience: 3250
    }
  });
});

app.get('/api/abilities', (req, res) => {
  res.json({
    code: 200,
    data: {
      power: 75,
      speed: 68,
      technique: 82,
      endurance: 70,
      tactics: 65
    }
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`
  ✨ 服务器已启动！

  🌐 本地访问: http://localhost:${PORT}
  📱 演示页面: http://localhost:${PORT}/preview.html

  按 Ctrl+C 停止服务器
  `);
});
