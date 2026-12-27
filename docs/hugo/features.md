## 功能概览
- 松林主视觉、个人简介、置顶文章、技术专题、最近更新。
- 博客概览、可展开/折叠的分类目录、文章章节目录、标签汇总与详情、归档。
- 本地全文搜索（标题、正文、代码；中英文、多关键词、摘要高亮）；索引加载失败回退标题搜索。搜索数据来自公开渲染文本。
- 浅色 / 深色模式（首次访问默认浅色、记住选择）；顶栏最右端独立切换，移动端目录，回到顶部。
- Hugo Markdown、表格、任务列表、脚注、Chroma 代码高亮、代码复制；可选原生 MathML 公式和 Mermaid 图表。
- 项目、友链、关于；可选 Giscus 文章评论与独立留言板、第三方阅读量。
- 简体中文、繁體中文、English 界面；内容按原文呈现。
- 原生 Hugo 的 HTML、RSS、Sitemap、robots.txt 与文章 slug；canonical、描述和 favicon。
- 静态资源独立；不带任何真实账户、个人文章或私有配置。
## 本地搜索
`params.search_full_text: true` 为默认值，按需加载由公开文章渲染文本生成的 `pine-search.json`。输入多个空格分隔的关键词，匹配标题、正文、代码并突出摘要；请求失败回退标题搜索。关闭后只搜索标题。发布的标题仍可能出现在目录；排除索引不等于访问控制。
## 阅读与外观
`color_mode: false` 固定浅色，否则右上角切换浅色和深色，首次访问浅色，记忆当前浏览器选择。`back_to_top: false` 关闭回顶部按钮。移动端可展开目录；章节目录由 Hugo 生成。
## 多语言
修改站点 `hugo.yaml`：`defaultContentLanguage: zh-cn`、`zh-tw` 或 `en`，对应 `locale: zh-CN`、`zh-TW` 或 `en-US`。这是 UI 界面语言，不自动翻译内容。
## 标签与阅读量
`article_tags`、`tag_nav`、`tag_pages` 控制主题标签显示；Hugo 自身 taxonomy 路由由 Hugo 管理。默认关闭第三方阅读量；启用后统计访问次数而不是独立读者。
