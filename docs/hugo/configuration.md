## 主题参数
在站点根目录的 `hugo.yaml` 下维护 `params`；完整默认值见主题根目录 `hugo.yaml`。

```yaml
params:
  profile:
    enable: true
    name: Your Name
    bio: 技术笔记与生活记录
    tagline: 技术与生活
    logo: ""
    avatar: /pine.svg
    hero_image: ""
    hero_title: "记录技术，也记录生活。"
    contacts:
      - name: GitHub
        url: https://github.com/yourname
  footer_brand: "Your Name · 我的博客"
  main_sections: [blog, posts]
  blog_path: blog
  group_order: [Hugo, 开发笔记]
  article_order: [first-note]
  featured_categories: [Hugo]
  pinned_articles: [first-note]
  pinned_limit: 6
  recent_limit: 6
  color_mode: true
  back_to_top: true
  search_full_text: true
  article_tags: true
  tag_nav: true
  tag_pages: true
  tag_exclude: []
  projects_title: 项目
  projects_intro: 开源作品与项目
  projects:
    - name: 示例项目
      description: 一个开源项目
      url: https://example.org/
      intro_url: /projects/my-tool/
      tags: [Hugo, Go]
  friends:
    - name: 朋友的博客
      description: 技术与生活
      url: https://example.org/
      icon: ""
  resources:
    - name: Hugo
      url: https://gohugo.io/
```

`profile.logo`、`favicon`、`avatar`、`hero_image` 可指向本地静态资源或 HTTPS 图片；默认使用 Pine 自带 SVG。项目和友链内容由站点自行配置，不包含主题作者的个人项目。顶部 Pine 与底部 Theme Pine 链接到 Hugo 主题仓库，Powered by Hugo 链接到官网。

`color_mode: false` 固定浅色；`back_to_top: false` 关闭回到顶部；`search_full_text: false` 仅搜索标题，不生成全文索引。全文索引按需加载、同源访问且仅包含公开文章的标题、分类、链接与渲染文本；`search: false`、`noindex: true`、`hidden: true` 的文章及草稿不进入全文索引（文章目录标题在实际公开页面仍可能显示）。不要把隐藏 HTML 当作私密内容。

`tag_nav: false` 隐藏顶部标签菜单，`tag_pages: false` 关闭主题标签浏览入口，`article_tags: false` 隐藏文章标签。Hugo 自身的 taxonomy 路由需要通过 Hugo taxonomies/disableKinds 配置控制；`tag_exclude` 仅影响主题显示，不更改文章 metadata。Sitemap 由 Hugo 生成；不希望某页进入 sitemap 时使用 Hugo front matter `sitemap: {disable: true}`，同时可设 `noindex: true`。

## 文章展示与顺序

默认按界面语言对分类名称排序（简体中文按拼音），未分类放在最后；组内文章按发布时间倒序。已有 `group_order` 与 `article_order` 可以覆盖默认顺序。

最近更新按发布时间从新到旧展示，包含符合排序的置顶文章；置顶区单独保留。文章卡片优先显示填写的 description，未填写时回退正文摘要；卡片保持统一尺寸。

## 可选页脚版权

在站点配置中设置 `footer_copyright` 为你自己的版权声明，并可选设置 `footer_copyright_url`。默认两项为空，不强制显示主题作者归属。仅设置文字时显示为普通文本；同时设置网址时可点击。

```yaml
params:
  footer_copyright: "© 2026 Your Name"
  footer_copyright_url: "https://example.org/"
```

每个项目可选配置 `intro_url`（1.3.6 新增），可指向站点内独立简介页或 HTTP(S) 链接。填写后在「查看项目」左边显示「项目简介」，不填时保持原项目卡片。
