# 基金业务仪表盘（React）

这是一个可直接发布的 React 仪表盘页面（使用 CDN 版 React），当前展示的是假数据。

## 为什么你“发布后打不开”

常见原因有两个：

1. 发布的是需要打包的 JSX 源码（浏览器无法直接执行）。
2. 所用 CDN 在当前网络不可达，导致 React 脚本加载失败。

本仓库已做两项处理：

- 页面改为纯浏览器可执行 JS（`src/app.js`），无需打包。
- `index.html` 增加 **多 CDN 自动回退**（jsDelivr → unpkg → bootcdn）。

## 直接发布（推荐）

把以下文件上传到任意静态托管（GitHub Pages / Vercel / Nginx）：

- `index.html`
- `src/app.js`
- `src/styles.css`

GitHub Pages 请确认：

- Branch：`main`
- Folder：`/(root)`

## 空白页快速排查

1. 打开浏览器开发者工具 Console：
   - 如果看到 `React CDN 不可用`，说明网络拦截了 CDN。
   - 如果看到 `找不到 ./src/app.js`，说明发布目录不完整。
2. 直接访问以下地址确认静态文件是否存在：
   - `https://<用户名>.github.io/<仓库名>/src/app.js`
   - `https://<用户名>.github.io/<仓库名>/src/styles.css`
