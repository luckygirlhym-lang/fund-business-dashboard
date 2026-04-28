# 基金业务仪表盘（可直接发布）

你现在这个版本改成了**完全不依赖外部 CDN**，避免 GitHub Pages 空白页。

## 为什么之前会空白

常见原因：

1. 发布的是 JSX 源码（浏览器不能直接跑）。
2. 外部 React CDN 被网络拦截。

## 现在的方案（稳定）

- `index.html` 直接加载 `src/app.js`
- `src/app.js` 使用原生 JS 渲染页面
- `src/styles.css` 负责样式

> 这样部署后不需要 npm，不需要构建，不依赖任何外网 CDN。

## GitHub Pages 配置

- Branch: `main`
- Folder: `/(root)`

## 发布必带文件

- `index.html`
- `src/app.js`
- `src/styles.css`

## 验证地址

- `https://<用户名>.github.io/<仓库名>/`
- `https://<用户名>.github.io/<仓库名>/src/app.js`
- `https://<用户名>.github.io/<仓库名>/src/styles.css`
