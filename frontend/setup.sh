#!/bin/bash

# 羽翼智能 - MVP前端项目启动脚本
# 使用方法: bash setup.sh

echo "🏸 羽翼智能 - MVP前端项目启动"
echo "================================"
echo ""

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 检测不到 Node.js"
    echo "请先安装 Node.js: https://nodejs.org/"
    exit 1
fi

echo "✅ 检测到 Node.js $(node -v)"
echo ""

# 进入项目目录
cd "$(dirname "$0")"

echo "📦 安装依赖..."
if npm install; then
    echo "✅ 依赖安装成功"
else
    echo "❌ 依赖安装失败"
    exit 1
fi

echo ""
echo "🚀 启动开发服务器..."
echo "⏳ 请稍候，正在启动..."
echo ""

npm run dev:h5

echo ""
echo "🎉 项目已启动！"
echo "浏览器应该会自动打开 http://localhost:8080"
echo ""
echo "如果没有自动打开，请手动访问上述地址"
echo ""
echo "按 Ctrl+C 停止服务器"
