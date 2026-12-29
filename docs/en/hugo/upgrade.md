## Independent versions
Pine for Hugo launches at 1.3.4 to align with Pine for Hexo and is maintained independently. It does not change Pine for Hexo 1.3.x or existing Hexo sites. See [Hugo releases](https://github.com/dreamay/hugo-theme-pine/releases).
Current release: [1.3.10](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.10). Name-sorted tags, separate article metadata and tags, an RSS link beside the footer credits with spacing, scoped metadata styles to fix syntax-highlighting collisions, and refreshed stylesheet caching.
Previous release: [1.3.9](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.9). Global header search, compact mobile navigation and a separate article TOC, improved home cards and recent updates, RSS subscriptions, estimated reading time and genuine update dates, image and code reading improvements, bounded pageview fallback, and category sorting.
Previous version: [1.3.8](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.8). Use the complete footer on blog overview, tag lists and detail pages, and archives; retain optional site views, and wrap footer content according to the available width when the directory is expanded or collapsed.
Earlier version: [1.3.7](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.7). Move the whole-directory toggle to the sidebar heading; align footer spacing, recent-card order, tag tie-breaking, and built-in page labels.
Earlier version: [1.3.6](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.6). Add opt-in native site-wide views, independently configurable from article views and sharing one counting request; disabled by default. Other features and layout remain unchanged. Add a desktop category-sidebar collapse/expand toggle while preserving mobile navigation. Add optional project overview links.

## Upgrade safely
Back up the site's Markdown and configuration. Review the release notes. For a submodule installation, fetch tags and check out the target version, then commit the submodule pointer in the site repository. For example once the target release exists:
```bash
git -C themes/hugo-theme-pine fetch --tags
git -C themes/hugo-theme-pine checkout v1.3.10
hugo server
hugo --minify
```
Merge settings into params in the site's hugo.yaml, not Hexo's _config.pine.yml. Keep your content, domain and comments. Preview and verify before deploying public/. To roll back, restore the previous theme version and rebuild.
