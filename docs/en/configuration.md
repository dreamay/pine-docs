Pine separates basic Hexo site information from theme-specific settings. Override theme defaults in the site root so upgrades do not replace your personal settings.

## Basic site information

Edit the site-level `_config.yml`:

```yaml
title: Knowledge Notes
subtitle: Technology and Life
description: Notes from learning and practice
author: Your Name
language: en
url: https://example.com
theme: pine
```

The header site name comes from `title`. The theme also reads the Hexo language and URL settings.

## Home page profile

Example `_config.pine.yml`:

```yaml
profile:
  enable: true
  name: Your Name
  avatar: /images/avatar.png
  bio: A place for lasting knowledge
  tagline: Technology and Life
  logo: /images/logo.svg
  favicon: /images/favicon.png
  hero_image: /images/forest.jpg
  hero_eyebrow: My Notes
  hero_title: Read, Think, Practice
  intro: Turn experience into reusable knowledge.
  hero_status: Updated regularly
  contacts:
    - name: GitHub
      url: https://github.com/example
footer_brand: My Notes
```

Place images under `source/images/` or use publicly accessible HTTPS image links. An empty avatar uses the Pine mark; empty home titles use the built-in translations. The personal profile card is disabled by default.

## Post organization

```yaml
group_order: [Databases, Linux, Life]
article_order: [mysql-notes, linux-notes]
featured_categories: [Databases, Linux]
featured_labels:
  Databases: Technical Notes
pinned_limit: 6
recent_limit: 6
pinned_articles: [mysql-notes]
```

Categories, posts and featured topics prioritize the configured order; remaining posts retain the default ordering. Pinned and recent limits accept integers from 3 to 6; both default to 6. Pin posts by slug, or use `pin` in front matter.

By default, category names sort according to the interface locale (pinyin for Simplified Chinese), with uncategorized last; posts within each group sort newest first by publication date. The existing `group_order` and `article_order` settings override these defaults.

Recent updates are ordered newest first by publication date, including pinned posts that qualify; the separate pinned section remains. Article cards prefer the supplied description, falling back to a body excerpt, and maintain equal card sizing.

## Pages and navigation

| Page | Default route |
| --- | --- |
| Home | `/` |
| Blog directory | `/blog/` |
| Tag index | `/tags/` |
| Projects | `/projects/` |
| Archive | `/archive/` |
| Links | `/links/` |
| About | `/about/` |

The tag menu has an independent switch. Other main pages are generated automatically. To customize the About page content, create `source/about/index.md` and write your introduction in Markdown.

```yaml
about_title: About this site
about_intro: Get to know me and this blog
about_custom_layout: false
legacy_routes: false
noindex: false
```

Enable `legacy_routes` to generate compatibility redirects for old `/knowledge/` routes. Keep `noindex: false` for public production sites. Turning it on for a test site is a search-engine instruction, not an access control.

## Projects and links

```yaml
projects_title: My Work
projects_intro: Projects I maintain
project_categories: [Open Source]
projects:
  - name: My Tool
    description: A simple tool
    url: https://github.com/example/tool
    intro_url: /projects/my-tool/
    tags: [JavaScript, Open Source]
friends:
  - name: A friend's blog
    description: Technology and essays
    url: https://example.org/
    icon: https://example.org/favicon.ico
resources:
  - name: Hexo
    description: Static blog framework
    url: https://hexo.io/
```

Projects follow the configured order. Friend links may have icons, and technical resources are displayed separately. Pine does not automatically copy the demo site's projects or contact details into your installation. Project topics refer to existing category names.

Each project may optionally set `intro_url` (new in 1.3.6) to an independent page within the site or an HTTP(S) URL. When set, a Project overview link appears to the left of the existing project link. Omit it to keep the existing card unchanged.

## All configuration fields

See the [configuration reference](../reference/) for defaults, types and purposes.

## Optional footer copyright

Set `footer_copyright` to your own copyright notice and optionally set `footer_copyright_url`. Both default to empty, with no mandatory theme author attribution. Text alone renders as plain text; setting a URL makes it clickable.

```yaml
footer_copyright: "© 2026 Your Name"
footer_copyright_url: "https://example.org/"
```
