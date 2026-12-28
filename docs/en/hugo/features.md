## Features
Home profile, pinned and recent posts, topics, expandable category directory, article TOC, tags, archives, client-side full-text search, light/dark appearance, responsive reading layout, back-to-top, code highlighting/copy, Projects, Links and About pages, optional Giscus comments/guestbook and third-party view counter, plus Simplified Chinese, Traditional Chinese and English interface catalogs. Native Hugo Markdown supports tables, task lists, footnotes, links and page bundles; optional native MathML and Mermaid are configurable.
## Local search
params.search_full_text defaults to true. Pine lazily loads pine-search.json, generated from published rendered posts. Search titles, body text and code with space-separated keywords; snippets are highlighted and the title-only search remains available if the index cannot load. Disabling full text leaves title search. search: false, noindex: true, hidden: true and drafts are excluded from full-text indexing. This is not access control.
## Appearance and navigation
color_mode: false forces light mode; otherwise the far-right header control remembers the browser's choice, starting in light. back_to_top: false disables the button. The article table of contents comes from Hugo; the mobile directory remains expandable.
## Languages
Use defaultContentLanguage: zh-cn, zh-tw or en, with locale: zh-CN, zh-TW or en-US. The interface changes; article texts and custom site values remain unchanged.
## Tags and pageviews
article_tags, tag_nav and tag_pages control the theme UI; Hugo manages taxonomy routes. Pageviews are optional third-party counts, not unique readers, and are off by default.

`params.pageview.enable` controls article views; `params.pageview.site_enable` (new in 1.3.6) controls the site-wide footer counter. They are independent and disabled by default. When enabled, article and site views share a real third-party PV request, with at most one report per real content page visit and separate statistics per domain. Failures show unavailable without preventing reading.

Use the complete footer on blog overview, tag lists and detail pages, and archives; retain optional site views, and wrap footer content according to the available width when the directory is expanded or collapsed.

## Collapsible category directory

The collapse control sits beside Expand all in the directory header. When collapsed, a compact restore control stays on the left rail.

On desktop, blog lists, posts and other pages with a category directory provide a collapse/expand button for the entire left sidebar. It is expanded by default, frees reading space when collapsed, and remembers the preference in the browser. Mobile navigation keeps its existing directory trigger.

Project cards support an optional `intro_url` for a separate overview without changing the existing project link.
