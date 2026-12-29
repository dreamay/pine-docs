## 寫文章
文章放在 `content/blog/`，使用 Hugo 的 Markdown Front matter。例如：

```yaml
---
title: "第一篇筆記"
slug: "first-note"
date: 2025-01-15T09:00:00+08:00
categories: ["開發筆記"]
tags: ["Hugo", "Markdown"]
pin: 100
draft: false
---
```

分類用於左側目錄，第一項作為 Pine 的目錄分組；Hugo 自身仍支援多個分類。標籤可以跨分類。推薦使用穩定的 slug，釋出後不要隨意修改路徑。預設按時間倒序，並支援主題引數 `group_order`、`article_order`、`pinned_articles`、`pinned_limit` 和 `recent_limit`。置頂既可用 `pin: true`，也可用正整數（優先順序高者在前）。

預設按介面語言對分類名稱排序（簡體中文按拼音），未分類放在最後；組內文章按發布時間倒序。已有 `group_order` 與 `article_order` 可以覆蓋預設順序。

寫作時可新增 `description` 作為首頁文章卡片的摘要，並用 `lastmod` 明確記錄文章更新時間。只有與 `date` 不同時才顯示更新時間；閱讀時長由原始 Markdown 估算。

Markdown 由 Hugo Goldmark 原生渲染，支援標準 Markdown、程式碼塊、表格、任務列表、圖片、連結、腳註。圖片可放在 `static/images/` 或 Hugo Page Bundle 中。Hugo 的原生連結、bundle、aliases 和 permalinks 規則可獨立配置；不自動遷移舊 Hexo 路由或評論歷史。原始 Markdown 不需要部署。

## 可選數學公式與 Mermaid
Hugo 的數學渲染使用內建 KaTeX 轉換函式構建 MathML，無需瀏覽器 CDN。啟用以下內容，使用 `\(…\)`、`\[…\]` 或 `$$…$$`：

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

Mermaid ：`params.markdown.mermaid: true` 時，文章的 Mermaid 程式碼塊在瀏覽器按需使用固定版本的 Mermaid ESM（jsDelivr CDN）渲染；資源載入失敗仍保留圖表原始碼。預設關閉外部圖表模組。MathML 的最終顯示取決於瀏覽器支援。Hugo 預設不渲染原始 HTML，只有信任內容且明確需要時才開啟 `markup.goldmark.renderer.unsafe`。
