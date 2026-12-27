## 为什么无法构建？
Hugo 版本应至少 0.158.0，测试标准版为 0.173.1。确认根配置 `theme: hugo-theme-pine` 与主题目录同名；子模块缺失时执行 `git submodule update --init --recursive`。
## 能直接安装 Hexo 的主题吗？
不能。两版 Pine 有相似视觉和功能，但生成器、模板、配置、文章路径、评论标识彼此独立。Hugo 不需要 npm。迁移请先创建新站点并验证内容、URL 和评论。
## 为什么博客、关于或项目页面是 404？
确认保留 exampleSite 中的页面 scaffold 与 layout 字段，默认文章路径为 content/blog；如果使用 content/posts，将 params.blog_path 改成 posts 并提供对应入口。
## 为什么搜不到文章？
检查是否是草稿或设了 search: false、noindex: true、hidden: true。确认 pine-search.json 能访问、search_full_text 已启用。排除搜索并不能让已经发布的网页私有。
## 评论为什么不出现？
启用 comments 后填入公开 Giscus 讨论仓库和匹配 ID；留言板还须启用 guestbook。没有正确配置时不会显示真实评论组件。
## 子路径或域名为什么不对？
修正 baseURL，包括子目录及末尾斜杠，重新生成并部署全部 public/。不要混用 Hexo 的 root 配置。
