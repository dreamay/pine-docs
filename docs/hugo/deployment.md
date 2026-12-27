## 构建与静态成品
```bash
hugo --minify
```

只将生成后的 `public/` 部署到 GitHub Pages、Vercel、Netlify 或其他静态托管；不要公开配置密钥、原始文章（如果希望保持源码私有）或生成缓存。Hugo 可直接运行于 CI，不需要 npm。自定义域名和部署依赖各托管平台设置。设置正确的 `baseURL`（含子目录和尾部斜杠），避免链接及 canonical 错误。

更新主题时先阅读发布说明，在站点中升级主题子模块或 Git checkout 到目标版本；本地预览验证后再部署。Hugo 版独立维护版本；不改变 Hexo 版 Pine 和任何已经使用 Hexo 的博客。
## GitHub Pages
在 CI 安装 Hugo（至少 0.158.0，建议固定测试版本），并检出主题子模块，然后执行 `hugo --minify`。上传 `public/` 作为 Pages artifact；自定义域名在 Pages 与 DNS 配置。在 Vercel 或 Netlify 选择 Hugo 或静态站构建，构建命令 `hugo --minify`、发布目录 `public`。无需 npm 或 Hexo。
## 发布前检查
确认首页、文章、导航、分类、标签、全文搜索、Sitemap、RSS 与实际 baseURL。建立站点与主题版本备份；如果有历史站点，另行处理旧 URL 重定向和评论迁移。部署前检查 `public/` 只包含准备公开的内容。
