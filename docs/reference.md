以下字段来自 Pine 公开默认配置，写入站点根目录 `_config.pine.yml`。未覆盖的字段继续使用主题默认值。

## 主页与身份

| 字段 | 默认 | 用途 |
| --- | --- | --- |
| `profile.enable` | false | 显示首页个人卡片 |
| `profile.avatar` | 空 | 头像 |
| `profile.bio` | 空 | 简介 |
| `profile.contacts` | [] | name / url 列表，可支持 HTTPS、mailto |
| `profile.logo` | 空 | 顶部站点标志 |
| `profile.favicon` | 空 | 浏览器标签图标 |
| `profile.hero_image` | 空 | 首页背景图 |
| `profile.name` | 空 | 作者名称，留空读取站点 author |
| `profile.tagline` | 空 | 副标题 |
| `profile.hero_eyebrow` | 空 | 主视觉顶部文字 |
| `profile.hero_status` | 空 | 主视觉状态 |
| `profile.hero_title` | 空 | 主视觉标题 |
| `profile.intro` | 空 | 主视觉及默认关于页简介 |
| `footer_brand` | 空 | 页脚品牌文字 |
| `footer_copyright` | 空（可选） | 页脚版权文字 |
| `footer_copyright_url` | 空（可选） | 页脚版权链接 |

## 文章与导航

| 字段 | 默认 | 用途 |
| --- | --- | --- |
| `group_order` | [] | 指定分类优先顺序 |
| `article_order` | [] | 指定 slug 优先顺序 |
| `featured_categories` | [] | 首页推荐分类，默认前四组 |
| `featured_labels` | {} | 首页专题别名 |
| `pinned_articles` | [] | 置顶 slug 列表 |
| `pinned_limit` | 6 | 置顶数量，范围 3–6 |
| `recent_limit` | 6 | 最近数量，范围 3–6 |
| `article_tags` | true | 文章顶部标签 |
| `tag_pages` | true | 标签汇总页与详情页 |
| `tag_nav` | true | 顶部标签导航 |
| `tag_exclude` | [] | 要隐藏的标签名称 |
| `back_to_top` | true | 滚动回顶按钮 |
| `search_full_text` | true | 1.3.2：使用公开文章全文索引 |
| `color_mode` | true | 1.3.2：明暗主题切换 |
| `legacy_routes` | false | 旧 knowledge 路由兼容 |
| `noindex` | false | 搜索引擎索引指令 |

## 项目与独立页面

| 字段 | 默认 | 用途 |
| --- | --- | --- |
| `projects` | [] | 项目列表：name、description、url、tags、intro_url |
| `project_categories` | [] | 项目专题分类 |
| `projects_title` | 空 | 项目页标题 |
| `projects_intro` | 空 | 项目页简介 |
| `friends` | [] | 友链列表：name、description、url、icon |
| `resources` | Hexo | 资源列表：name、description、url |
| `about_title` | 空 | 关于页标题 |
| `about_intro` | 空 | 关于页简介 |
| `about_custom_layout` | false | 自定义关于正文是否取消额外卡片包装 |

## 服务和扩展

| 字段 | 默认 | 用途 |
| --- | --- | --- |
| `comments.enable` | false | 启用 Giscus 文章评论 |
| `comments.repo` | 空 | 评论仓库 |
| `comments.repo_id` | 空 | Giscus 仓库 ID |
| `comments.category` | Announcements | Discussions 分类名称 |
| `comments.category_id` | 空 | Discussions 分类 ID |
| `pageview.enable` | false | 单篇文章阅读量（真实第三方 PV） |
| `pageview.site_enable` | false | 全站访问量（1.3.6；页脚真实 PV） |
| `markdown.footnotes` | true | 脚注 |
| `markdown.math` | true | 数学公式 |
| `markdown.mermaid` | true | Mermaid 图表 |
| `guestbook.enable` | false | 1.3.2：关于页留言板（需要已配置且开启 Giscus） |

标有 1.3.2 的字段以该版本正式发行说明为准。
