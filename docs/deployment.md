Pine 生成普通静态网页。部署平台无需运行数据库；只要托管 Hexo 的构建目录即可。

## 构建成品

在站点根目录执行：

```bash
npm ci
npx hexo clean
npx hexo generate
```

最终输出在 `public/`。确认其中有 `index.html`、`blog/index.html` 和主题资源。

## GitHub Pages

如果使用独立的源码仓库，建议将生成的 `public/` 同步到可公开访问的部署仓库。更简单的方案是使用 GitHub Actions 的 Pages artifact：

1. 将 Hexo 站点及依赖锁定文件推送到 GitHub 仓库；不要把密钥写进配置。
2. 在仓库设置 → Pages 里选择 GitHub Actions 作为部署来源。
3. 新建一个工作流，检出站点（含所需主题源码）、安装锁定的依赖、执行 Hexo 构建、上传 `public/` 作为 Pages artifact、部署。
4. 确认站点 URL 与仓库部署位置一致，再通过 Pages 提供的地址访问。

常见 URL 配置（仓库项目站点）：

```yaml
url: https://YOUR_ACCOUNT.github.io/YOUR_REPO
root: /YOUR_REPO/
```

自定义域名或用户站点通常使用 `root: /`，URL 改为实际 HTTPS 地址。配置自定义域名时，遵循 [GitHub Pages 官方说明](https://docs.github.com/pages)。

## Vercel / Netlify

这两个平台也能部署 Hexo 的静态产物。可连接自己的源码仓库进行构建，也可直接部署经过验证的静态产物。

| 配置项 | 值 |
| --- | --- |
| 安装 | `npm ci` |
| 构建命令 | `npx hexo clean && npx hexo generate` |
| 输出目录 | `public` |
| Node.js | 22 或更高的兼容版本 |

确保主题代码以及其锁定依赖已经可用。不要误把整个源码仓库当成发布目录。跨平台或备用站发布建议采用同一份经过验证的静态产物。

## Sitemap 与搜索引擎

Pine 会生成站点地图和 robots 文件。生产环境确保 `noindex: false`，且 `url` 对应正式域名。访问 `/sitemap.xml` 检查地址正确后再提交给搜索引擎。备用站可以使用规范链接指向主站，以减少重复内容影响。搜索引擎收录由其自身决定。

## 安全与回滚

- 将私人维护说明、原稿和密钥保留在站点发布目录之外。
- CI 中的部署凭据通过平台 Secrets 管理，而非前端配置。
- 每次发布检查生成文件、站点链接、评论和移动端表现。
- 构建失败时先检查日志，不要删除线上可用版本；修复后重新生成部署。
