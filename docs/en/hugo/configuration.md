## Configuration
All custom settings live in the site's `params:` map; see the theme's `hugo.yaml` for the complete default parameters.

```yaml
params:
  profile:
    enable: true
    name: Your Name
    bio: Notes on technology and life
    tagline: Technology and life
    hero_title: Write, organize and share.
    contacts:
      - name: GitHub
        url: https://github.com/yourname
  footer_brand: Your Name
  color_mode: true
  back_to_top: true
  search_full_text: true
  article_tags: true
  tag_nav: true
  tag_pages: true
  tag_exclude: []
  featured_categories: [Development]
  pinned_limit: 6
  recent_limit: 6
  projects:
    - name: My project
      description: An open-source project
      url: https://example.org/
      intro_url: /projects/my-tool/
      tags: [Hugo, Go]
  friends: []
  resources:
    - name: Hugo
      url: https://gohugo.io/
```

Select `defaultContentLanguage: zh-cn`, `zh-tw` or `en` (and matching locale). Interface strings are localized; article content and custom values remain as written. Light is the initial appearance, with local browser preference saved per origin. Set `color_mode: false` to force light and `back_to_top: false` to hide the back-to-top button.

The text search index is generated from rendered public posts and fetched only when searching. Queries run locally in the browser. `search_full_text: false` limits search to titles; `search: false`, `noindex: true`, `hidden: true` and drafts are excluded from full-text indexing. Directory titles of intentionally published posts may still be visible. Tag controls affect theme UI; Hugo taxonomies and sitemap settings remain native Hugo configuration.

## Post display and order

By default, category names sort according to the interface locale (pinyin for Simplified Chinese), with uncategorized last; posts within each group sort newest first by publication date. The existing `group_order` and `article_order` settings override these defaults.

Recent updates are ordered newest first by publication date, including pinned posts that qualify; the separate pinned section remains. Article cards prefer the supplied description, falling back to a body excerpt, and maintain equal card sizing.

## Optional footer copyright

Set `footer_copyright` to your own copyright notice and optionally set `footer_copyright_url`. Both default to empty, with no mandatory theme author attribution. Text alone renders as plain text; setting a URL makes it clickable.

```yaml
params:
  footer_copyright: "© 2026 Your Name"
  footer_copyright_url: "https://example.org/"
```

Each project may optionally set `intro_url` (new in 1.3.6) to an independent page within the site or an HTTP(S) URL. When set, a Project overview link appears to the left of the existing project link. Omit it to keep the existing card unchanged.
