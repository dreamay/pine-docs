# Pine 官方文档

用于 Pine Hexo 与 Hugo 两个独立主题的静态文档站。简体正文在 `docs/`，繁体在 `docs/zh-TW/`，英文在 `docs/en/`；Hugo 正文按语言置于对应目录的 `hugo/` 下，保留既有 Hexo URL；界面语言在 `scripts/locales.mjs` 中维护，页面路由和导航集中在 `scripts/build.mjs`，视觉与交互位于 `assets/`。仅包含公共主题文档，不包含演示博客原稿或私人维护说明。

## 开发与构建

Node.js 22+：

```bash
npm ci
npm run test
npm run preview
```

在浏览器访问 http://localhost:4173/。发布 `dist/` 目录。站点部署到根路径时无需配置额外变量；发布到项目子路径时例如：

```bash
DOCS_BASE_PATH=/pine-docs/ npm run build
```

GitHub Actions 自动根据 Pages 配置识别子路径，使用官方 Pages artifact 发布。将 GitHub 仓库 Settings → Pages 的 Source 设为 GitHub Actions。若绑定自定义域名，建议显式将仓库变量 `DOCS_BASE_PATH` 设置为 `/`。

官网：https://pine-docs.mxsong.com/ 。简体中文为默认语言，英文及繁体为独立静态路由。

如需指定文档版本，修改 `scripts/build.mjs` 内对应平台的版本号，并同步更新相应 Markdown 文档。

著作权归 [MXSONG](https://mxsong.com/)；主题源码采用 MIT 许可证：[Pine](https://github.com/dreamay/hexo-theme-pine)。
