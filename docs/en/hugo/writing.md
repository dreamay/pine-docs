## Write an article
```yaml
---
title: "A new note"
slug: "new-note"
date: 2025-01-15T09:00:00+08:00
categories: ["Development"]
tags: ["Hugo", "Markdown"]
pin: 10
draft: false
---
```

The first category is the Pine directory group. Tags cross category boundaries. Both `pin: true` and positive numeric priority are supported; ordered post and group preferences are available. Use stable slugs and Hugo aliases/permalinks for migrations.


By default, category names sort according to the interface locale (pinyin for Simplified Chinese), with uncategorized last; posts within each group sort newest first by publication date. The existing `group_order` and `article_order` settings override these defaults.

Use `description` for the article-card excerpt, and optionally set `lastmod` to record a genuine update. The update date is displayed only when it differs from `date`; reading time is estimated from raw Markdown.

## Markdown and media
Hugo Goldmark renders Markdown, code blocks, tables, tasks, images, links and footnotes. Put images in static/images/ or use Hugo page bundles. Use stable slugs, aliases and permalinks when migrating. The publisher only needs the generated public directory.
## Math and diagrams
Enable the native MathML hook with Goldmark passthrough:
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
Use `\(…\)`, `\[…\]` or `$$…$$` delimiters. Native MathML needs no external CDN, but its display depends on browser support. Set params.markdown.mermaid to true for optional pinned-version Mermaid ESM from jsDelivr; failed loads preserve the source. Raw HTML is disabled by default; enable markup.goldmark.renderer.unsafe only for trusted content.
