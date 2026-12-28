## Native Hugo configuration
| Setting | Purpose |
|---|---|
| baseURL | Complete public URL and trailing slash |
| title | Site title |
| theme | hugo-theme-pine |
| defaultContentLanguage / locale | UI language and locale |
| taxonomies | category: categories, tag: tags |
| markup | Goldmark, Chroma, table of contents |
| enableRobotsTXT | Generate robots.txt |
## Pine params
| Setting | Default or purpose |
|---|---|
| profile | Author, logo, avatar, hero and contacts; off by default |
| footer_brand | Custom footer |
| footer_copyright | empty (optional) — Footer copyright text |
| footer_copyright_url | empty (optional) — Footer copyright URL |
| main_sections | [blog, posts] |
| blog_path | blog |
| group_order / article_order | Directory group and article order |
| featured_categories / pinned_articles | Featured groups and pins |
| pinned_limit / recent_limit | 6 / 6 |
| article_tags / tag_pages / tag_nav | true |
| tag_exclude | []; omit specified tags |
| color_mode / back_to_top / search_full_text | true |
| projects / friends / resources | Projects, links and resources |
| projects[].intro_url | Each project may optionally set `intro_url` (new in 1.3.6) to an independent page within the site or an HTTP(S) URL. When set, a Project overview link appears to the left of the existing project link. Omit it to keep the existing card unchanged. |
| comments.enable / guestbook.enable / pageview.enable | false |
| pageview.site_enable | false; Site-wide pageviews (1.3.6; footer) |
| markdown.math / markdown.mermaid | false |
| noindex | false |
See the [complete theme hugo.yaml](https://github.com/dreamay/hugo-theme-pine/blob/main/hugo.yaml). Merge the desired params into the site configuration rather than editing theme files.
