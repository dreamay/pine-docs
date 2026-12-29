Pine uses Hexo to manage posts without a database. Source files live under `source/_posts/`, and rendered posts use `/blog/<slug>/`.

## Create and organize a post

```markdown
---
title: MySQL Notes
date: 2026-01-01 10:00:00
categories:
  - Databases
tags:
  - MySQL
  - SQL
pin: false
---

## Preparation

Start writing here…

<!-- more -->

Continue with a more complete explanation.
```

Title, date, categories and tags are Hexo front matter. Keep slugs and filenames stable to preserve existing links. Pine primarily uses the first category when grouping a post in the directory.

## Categories, tags and pinned posts

```yaml
# _config.pine.yml
article_tags: true
tag_pages: true
tag_nav: true
tag_exclude: [imported]
pinned_limit: 6
pinned_articles: [mysql-notes]
```

- Categories group posts in the blog directory and sidebar.
- Tags can connect topics across categories; a post may have multiple tags.
- `tag_nav: false` hides only the main tag menu; `tag_pages: false` disables the tag index and detail pages; `article_tags: false` hides tags on posts.
- Pin posts using a slug list in the theme config, or `pin: true` or a positive numeric priority in a post's front matter. The explicit list takes priority, followed by other pinned posts sorted by number.

By default, category names sort according to the interface locale (pinyin for Simplified Chinese), with uncategorized last; posts within each group sort newest first by publication date. The existing `group_order` and `article_order` settings override these defaults.

Use `description` for the article-card excerpt, and optionally set `updated` to record a genuine update. The update date is displayed only when it differs from `date`; reading time is estimated from raw Markdown.

## Markdown and code

Pine uses Hexo's default Marked renderer and supports standard Markdown, GFM tables, task lists, code blocks and images. The section table of contents is generated from rendered headings.

````markdown
## SQL example

```sql
SELECT id, name FROM users ORDER BY id;
```

| Field | Type |
|:--|:--|
| id | INT |
| name | VARCHAR |

- [x] Complete
- [ ] To do
````

Code blocks offer copying, and large tables can scroll horizontally on narrower screens.

## Math, footnotes and diagrams

Three Markdown extensions are enabled by default. Disable them individually if needed:

```yaml
markdown:
  footnotes: true
  math: true
  mermaid: true
```

````markdown
A paragraph with a footnote.[^1]

[^1]: Footnote example.

Inline math: $E=mc^2$

```mermaid
graph TD
  A[Start] --> B[Read data]
  B --> C[Done]
```
````

Math and diagram assets are loaded only on pages using the relevant syntax. If a diagram fails to render, its original code is preserved. Other nonstandard Markdown plugin syntax requires the corresponding plugin configuration.

## Images and galleries

Store public images under `source/images/` and reference them in Markdown. If hosted under a subpath, check the generated image URLs.

```markdown
![Description](/images/example.png)
```

A post can include a `photos` gallery in front matter:

```yaml
photos:
  - /images/photo01.jpg
  - https://example.org/photo02.jpg
```

Images on the static site are public; do not put private originals or credentials in the site's assets.
