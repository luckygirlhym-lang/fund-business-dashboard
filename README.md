# 基金业务仪表盘（React）

这是一个可直接发布的 React 仪表盘页面（使用 CDN 版 React），当前展示的是假数据。

## 为什么你“发布后打不开”

你之前直接发布源码时，页面会去加载 `main.jsx` 这类需要打包器编译的文件，浏览器无法直接运行 JSX，所以会白屏。

本仓库已改为 **免打包可直接发布** 方案：

- `index.html` 直接加载 CDN 版 React/ReactDOM
- 页面逻辑在 `src/app.js`（纯浏览器可执行 JS）
- 样式在 `src/styles.css`

## 直接发布（推荐）

把以下文件上传到任意静态托管（GitHub Pages / Vercel / Nginx）：

- `index.html`
- `src/app.js`
- `src/styles.css`

即可打开页面。

## 如果你要改回工程化（Vite）

`package.json` 仍保留了 Vite 配置，后续可继续用 `npm install && npm run dev` 进行本地开发。
