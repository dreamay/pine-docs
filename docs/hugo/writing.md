## 写文章
文章放在 `content/blog/`，使用 Hugo 的 Markdown Front matter。例如：

```yaml
---
title: "第一篇笔记"
slug: "first-note"
date: 2025-01-15T09:00:00+08:00
categories: ["开发笔记"]
tags: ["Hugo", "Markdown"]
pin: 100
draft: false
---
```

分类用于左侧目录，第一项作为 Pine 的目录分组；Hugo 自身仍支持多个分类。标签可以跨分类。推荐使用稳定的 slug，发布后不要随意修改路径。默认按时间倒序，并支持主题参数 `group_order`、`article_order`、`pinned_articles`、`pinned_limit` 和 `recent_limit`。置顶既可用 `pin: true`，也可用正整数（优先级高者在前）。

默认按界面语言对分类名称排序（简体中文按拼音），未分类放在最后；组内文章按发布时间倒序。已有 `group_order` 与 `article_order` 可以覆盖默认顺序。

写作时可添加 `description` 作为首页文章卡片的摘要，并用 `lastmod` 明确记录文章更新时间。只有与 `date` 不同时才显示更新时间；阅读时长由原始 Markdown 估算。

Markdown 由 Hugo Goldmark 原生渲染，支持标准 Markdown、代码块、表格、任务列表、图片、链接、脚注。图片可放在 `static/images/` 或 Hugo Page Bundle 中。Hugo 的原生链接、bundle、aliases 和 permalinks 规则可独立配置；不自动迁移旧 Hexo 路由或评论历史。原始 Markdown 不需要部署。

## 可选数学公式与 Mermaid
Hugo 的数学渲染使用内置 KaTeX 转换函数构建 MathML，无需浏览器 CDN。启用以下内容，使用 `\(…\)`、`\[…\]` 或 `$$…$$`：

```yaml
markup:
  goldmark:
    extensions:
      passthrough:
        enable: true
        delimiters:
          block: [['\[', '\]'], ['$$', '$$']]
          inline: [['\(', '\)']]
params:
  markdown:
    math: true
    mermaid: false
```

Mermaid ：`params.markdown.mermaid: true` 时，文章的 Mermaid 代码块在浏览器按需使用固定版本的 Mermaid ESM（jsDelivr CDN）渲染；资源加载失败仍保留图表源码。默认关闭外部图表模块。MathML 的最终显示取决于浏览器支持。Hugo 默认不渲染原始 HTML，只有信任内容且明确需要时才开启 `markup.goldmark.renderer.unsafe`。
