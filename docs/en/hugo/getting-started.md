> Pine for Hugo 1.3.10 is a separate theme. Do not mix the Hexo and Hugo installation commands or configuration.

## Preview the independent example site
Use Hugo **0.158.0+**. Tested with the official Hugo 0.173.1 standard Linux binary. See the [Hugo installation instructions](https://gohugo.io/installation/).

```bash
git clone https://github.com/dreamay/hugo-theme-pine.git
cd hugo-theme-pine/exampleSite
hugo server --themesDir ../..
```

The example includes only original sample posts and placeholder projects; no private posts or integration credentials.

## Install on your own site
```bash
hugo new site my-blog --format yaml
cd my-blog
git init
git submodule add https://github.com/dreamay/hugo-theme-pine.git themes/hugo-theme-pine
git -C themes/hugo-theme-pine checkout v1.3.10
cp themes/hugo-theme-pine/exampleSite/hugo.yaml hugo.yaml
cp -R themes/hugo-theme-pine/exampleSite/content/. content/
```

Edit your own `hugo.yaml`:

```yaml
baseURL: https://your-domain.example/
title: My blog
theme: hugo-theme-pine
defaultContentLanguage: en
locale: en-US
enableRobotsTXT: true
taxonomies:
  category: categories
  tag: tags
```

For an existing site, merge the settings instead of replacing your content. Copy or create the page scaffolds in `exampleSite/content/`, preserving the layout fields for Projects, Links, Archive and About. The default article directories are `content/blog/` and `content/posts/`; set `params.blog_path: posts` to use the latter as the directory entry.

```bash
hugo server
hugo --minify
```
