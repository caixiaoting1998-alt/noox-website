# NOOX — Collect. Discover. Belong.

NOOX 潮玩收藏品牌官网 Demo。纯静态单页应用(SPA),原生 HTML / CSS / JavaScript,无需任何框架或构建工具。

## 在线预览

直接用浏览器打开 `index.html` 即可，或部署到任意静态托管(GitHub Pages / Vercel / Netlify)。

## 页面

1. 首页 Home — 品牌 Hero、系列展示、新品推荐、会员入口
2. 产品详情 Products — 多图切换、规格表、数量选择、加入购物车、手风琴详情
3. 系列展示 Collections — 系列筛选、产品网格
4. 品牌故事 Story — 品牌叙事、工艺介绍、数据统计
5. 会员 / 收藏 Membership — 个人收藏墙

## 技术要点

1. 基于 hash 的前端路由(`#/`、`#/product/:id`、`#/collections/:filter`、`#/story`、`#/member`)
2. 纯原生 JS,无依赖
3. 购物车抽屉、搜索浮层、滚动入场动画(IntersectionObserver)、Toast 提示
4. 设计风格:纯黑背景 + 橙色点缀(#ff4d1c) + Inter 字体

## 目录结构

```
noox/
├── index.html              # 站点骨架
├── style.css               # 全部样式
├── data.js                 # 产品 / 收藏数据
├── app.js                  # 路由与页面模板、交互逻辑
├── assets/                 # 图片资源(产品图、logo、背景)
├── noox-standalone.html    # 单文件离线版(所有资源已 base64 内联,双击即可打开)
└── build_standalone.py     # 生成单文件版的脚本
```

## 本地运行

直接双击 `index.html`,或用任意静态服务器打开。

## 单文件版本

`noox-standalone.html` 将 CSS / JS / 图片全部内联到一个 HTML 文件,适合离线分享。重新生成方式:

```bash
python3 build_standalone.py
```
