> 推荐环境：Node.js 22+、Git、Hexo 8.x。Pine 是独立开源的 Hexo 主题，使用 Markdown 编写内容，生成纯静态网页。

## 1. 创建 Hexo 站点

如果已有 Hexo 博客，直接跳到第二步。新建站点可以使用 Hexo CLI：

```bash
npm install -g hexo-cli
hexo init my-blog
cd my-blog
npm install
```

## 2. 安装 Pine

在 Hexo 站点根目录执行：

```bash
git clone https://github.com/dreamay/hexo-theme-pine.git themes/pine
npm ci --prefix themes/pine
npm install hexo-renderer-ejs
```

如需固定版本，可在克隆之后先执行 `git -C themes/pine checkout v1.3.10`，再安装依赖。正式版本请以 [GitHub Releases](https://github.com/dreamay/hexo-theme-pine/releases) 为准。

## 3. 启用主题

修改站点根目录的 `_config.yml`，不是主题目录里的文件：

```yaml
title: 我的博客
author: Your Name
language: zh-CN
url: https://example.com
theme: pine
```

如果在 GitHub Pages 的仓库子路径部署，站点 URL 应填完整的项目路径，且 `root` 设成实际子路径。详见[部署指南](../deployment/)。

复制 Pine 的默认配置到站点根目录，保存为 `_config.pine.yml`，以后在这里进行个性化配置：

```bash
cp themes/pine/_config.yml _config.pine.yml
```

## 4. 创建第一篇文章

```bash
npx hexo new "Hello Pine"
```

编辑 `source/_posts/` 下的新 Markdown，填写标题、日期、分类、标签和正文。更多字段请看[文章写作](../writing/)。

## 5. 本地预览

```bash
npx hexo clean
npx hexo generate
npx hexo server
```

打开终端给出的本地地址（通常为 http://localhost:4000），验证首页、博客目录和文章页面。部署时只需要上传 `public/` 内的构建成品。

## 接下来

- [个性化配置](../configuration/)：更改站名、头像、首页卡片和导航内容。
- [公开评论与留言](../community/)：接入 Giscus 或关闭第三方服务。
- [发布博客](../deployment/)：GitHub Pages、Vercel、Netlify 均可承载静态文件。
