These fields come from Pine's public defaults. Set overrides in the site root `_config.pine.yml`; fields left unspecified retain the theme defaults.

## Home and identity

| Field | Default | Purpose |
| --- | --- | --- |
| `profile.enable` | false | Show the homepage profile card |
| `profile.avatar` | empty | Avatar |
| `profile.bio` | empty | Short introduction |
| `profile.contacts` | [] | List of name / url pairs, HTTPS or mailto |
| `profile.logo` | empty | Header brand logo |
| `profile.favicon` | empty | Browser tab icon |
| `profile.hero_image` | empty | Homepage background image |
| `profile.name` | empty | Author name; falls back to site author |
| `profile.tagline` | empty | Short subtitle |
| `profile.hero_eyebrow` | empty | Small heading above the hero |
| `profile.hero_status` | empty | Hero status |
| `profile.hero_title` | empty | Hero title |
| `profile.intro` | empty | Hero and default About introduction |
| `footer_brand` | empty | Footer branding |
| `footer_copyright` | empty (optional) | Footer copyright text |
| `footer_copyright_url` | empty (optional) | Footer copyright URL |

## Posts and navigation

| Field | Default | Purpose |
| --- | --- | --- |
| `group_order` | [] | Category priority order |
| `article_order` | [] | Post slug priority order |
| `featured_categories` | [] | Home topics; first four groups by default |
| `featured_labels` | {} | Home topic badges |
| `pinned_articles` | [] | List of pinned slugs |
| `pinned_limit` | 6 | Pinned post limit, from 3 to 6 |
| `recent_limit` | 6 | Recent post limit, from 3 to 6 |
| `article_tags` | true | Tags on post pages |
| `tag_pages` | true | Tag index and detail pages |
| `tag_nav` | true | Main tag menu |
| `tag_exclude` | [] | Tag names to hide |
| `back_to_top` | true | Back-to-top control |
| `search_full_text` | true | 1.3.2: full-text index of public articles |
| `color_mode` | true | 1.3.2: light/dark appearance switch |
| `legacy_routes` | false | Compatibility for old knowledge routes |
| `noindex` | false | Search-engine indexing instruction |

## Projects and independent pages

| Field | Default | Purpose |
| --- | --- | --- |
| `projects` | [] | Projects: name, description, url, tags, intro_url |
| `project_categories` | [] | Project topic categories |
| `projects_title` | empty | Projects page title |
| `projects_intro` | empty | Projects introduction |
| `friends` | [] | Friend links: name, description, url, icon |
| `resources` | Hexo | Resources: name, description, url |
| `about_title` | empty | About page title |
| `about_intro` | empty | About page introduction |
| `about_custom_layout` | false | Remove the extra card around custom About body |

## Services and extensions

| Field | Default | Purpose |
| --- | --- | --- |
| `comments.enable` | false | Enable Giscus post comments |
| `comments.repo` | empty | Discussion repository |
| `comments.repo_id` | empty | Giscus repository ID |
| `comments.category` | Announcements | Discussion category name |
| `comments.category_id` | empty | Discussion category ID |
| `pageview.enable` | false | Third-party article pageviews (PV) |
| `pageview.site_enable` | false | Site-wide pageviews (1.3.6; footer) |
| `markdown.footnotes` | true | Footnotes |
| `markdown.math` | true | Math formulas |
| `markdown.mermaid` | true | Mermaid diagrams |
| `guestbook.enable` | false | 1.3.2: About guestbook, requires enabled and configured Giscus |

See the published 1.3.2 release notes for fields marked with that version.
