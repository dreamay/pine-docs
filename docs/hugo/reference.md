## Hugo 原生站点设置
| 字段 | 用途 |
|---|---|
| baseURL | 完整公开地址与末尾斜杠 |
| title | 站点标题 |
| theme | hugo-theme-pine |
| defaultContentLanguage / locale | UI 语言与 locale |
| taxonomies | category: categories、tag: tags |
| markup | Goldmark、Chroma、目录配置 |
| enableRobotsTXT | 生成 robots.txt |
## Pine params
| 字段 | 默认值或用途 |
|---|---|
| profile | 个人信息、logo、头像、hero、联系方式；默认关闭 |
| footer_brand | 自定义页脚 |
| footer_copyright | 空（可选） — 页脚版权文字 |
| footer_copyright_url | 空（可选） — 页脚版权链接 |
| main_sections | [blog, posts] |
| blog_path | blog |
| group_order / article_order | 目录分组与文章顺序 |
| featured_categories / pinned_articles | 首页专题与置顶列表 |
| pinned_limit / recent_limit | 6 / 6 |
| article_tags / tag_pages / tag_nav | true |
| tag_exclude | []，隐藏指定标签 |
| color_mode / back_to_top / search_full_text | true |
| projects / friends / resources | 项目、友链和资源卡片 |
| projects[].intro_url | 每个项目可选配置 `intro_url`（1.3.6 新增），可指向站点内独立简介页或 HTTP(S) 链接。填写后在「查看项目」左边显示「项目简介」，不填时保持原项目卡片。 |
| comments.enable / guestbook.enable / pageview.enable | false |
| pageview.site_enable | false; 全站访问量（1.3.6；页脚真实 PV） |
| markdown.math / markdown.mermaid | false |
| noindex | false |
完整字段与结构见 [主题默认 hugo.yaml](https://github.com/dreamay/hugo-theme-pine/blob/main/hugo.yaml)。请在站点配置中合并所需 params，而不是覆盖主题文件。
