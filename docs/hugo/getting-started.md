> 这里是 Hugo 版 Pine，版本 1.3.10。Hexo 与 Hugo 独立安装，不混用配置和命令。

## 先运行示例站
建议 Hugo **0.158.0 或更高**；本主题使用官方 Hugo 0.173.1 标准版在 Linux 验证。安装 Hugo 请参考 [官方安装说明](https://gohugo.io/installation/)。

```bash
git clone https://github.com/dreamay/hugo-theme-pine.git
cd hugo-theme-pine/exampleSite
hugo server --themesDir ../..
```

打开终端提示的地址（通常为 <http://localhost:1313/>）。示例中包含三篇原创 Markdown 文章、项目和友链。

## 安装到自己的 Hugo 网站
```bash
hugo new site my-blog --format yaml
cd my-blog
git init
git submodule add https://github.com/dreamay/hugo-theme-pine.git themes/hugo-theme-pine
git -C themes/hugo-theme-pine checkout v1.3.10
```

把示例站文件复制到新站点（新站点中没有旧文章时）：

```bash
cp themes/hugo-theme-pine/exampleSite/hugo.yaml hugo.yaml
cp -R themes/hugo-theme-pine/exampleSite/content/. content/
```

在站点根目录的 `hugo.yaml` 修改：

```yaml
baseURL: https://your-domain.example/
title: 我的博客
theme: hugo-theme-pine
defaultContentLanguage: zh-cn
locale: zh-CN
enableRobotsTXT: true

taxonomies:
  category: categories
  tag: tags
```

`defaultContentLanguage` 用 `zh-cn`（简体）、`zh-tw`（繁体）或 `en`（英文）；`locale` 相应为 `zh-CN`、`zh-TW` 或 `en-US`。主题 UI 文案位于 `i18n/`；文章标题、正文、分类、项目和个人信息不自动翻译。

如果已有 Hugo 网站，请在自己的配置中合并上面的主题配置，勿覆盖已有内容。主题默认将 `content/blog/`、`content/posts/` 下的普通页面视为文章；建议统一使用 `content/blog/`。复制或创建示例中的 `content/blog/_index.md`、`archive.md`、`projects.md`、`links.md`、`about.md`，保留它们的 layout 字段，以便导航对应页面实际存在。若使用 `posts/` 作为博客入口，将 `params.blog_path` 改为 `posts`。

```bash
hugo server
hugo --minify
```
