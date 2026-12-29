> Recommended: Node.js 22+, Git, and Hexo 8.x. Pine is an independent, open-source Hexo theme. Write your content in Markdown and generate a static website.

## 1. Create a Hexo site

If you already have a Hexo blog, skip to step two. Otherwise use the Hexo CLI:

```bash
npm install -g hexo-cli
hexo init my-blog
cd my-blog
npm install
```

## 2. Install Pine

Run these commands in the Hexo site root:

```bash
git clone https://github.com/dreamay/hexo-theme-pine.git themes/pine
npm ci --prefix themes/pine
npm install hexo-renderer-ejs
```

For a reproducible installation, run `git -C themes/pine checkout v1.3.10` after cloning and before installing the dependencies. See [GitHub Releases](https://github.com/dreamay/hexo-theme-pine/releases) for published versions.

## 3. Enable the theme

Edit your **site-level** `_config.yml`, not the file inside the theme directory:

```yaml
title: My Blog
author: Your Name
language: en
url: https://example.com
theme: pine
```

If you deploy to a GitHub Pages project subpath, set the site URL and `root` to match the actual location. See [Deployment](../deployment/).

Copy Pine's default settings into the site root as `_config.pine.yml`. Make your own changes in that file:

```bash
cp themes/pine/_config.yml _config.pine.yml
```

## 4. Create your first post

```bash
npx hexo new "Hello Pine"
```

Edit the new Markdown file under `source/_posts/`. Fill in the title, date, categories, tags and content. For details, see [Writing](../writing/).

## 5. Preview locally

```bash
npx hexo clean
npx hexo generate
npx hexo server
```

Open the local address printed in the terminal (usually http://localhost:4000). Check the home page, blog directory and post pages. Only the generated contents of `public/` need to be deployed.

## Next steps

- [Configuration](../configuration/): site name, avatar, home cards and navigation.
- [Comments and guestbook](../community/): enable Giscus or keep third-party services disabled.
- [Deployment](../deployment/): host your static output with GitHub Pages, Vercel or Netlify.
