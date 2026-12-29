Before upgrading, check [GitHub Releases](https://github.com/dreamay/hexo-theme-pine/releases) and your current version. Back up your source and custom configuration, then preview the upgraded site locally.

## Update the theme with Git

If Pine is installed in `themes/pine/`, fetch tags and switch to a published version:

```bash
git -C themes/pine fetch --tags
git -C themes/pine checkout v1.3.10
npm ci --prefix themes/pine
npm ci
npx hexo clean
npx hexo generate
npx hexo server
```

Replace the example version with your intended release. If Pine is installed as a dependency, use your site's dependency manager and commit the updated lockfile.

## Upgrade checklist

1. Compare new theme defaults with your root `_config.pine.yml` and add any needed fields.
2. Preserve posts, images, categories, dates, site URL and discussion repository settings.
3. Check all UI languages, section navigation, code blocks, tags, comments and mobile readability.
4. Verify that existing site links still work before publishing generated files.
5. If something is broken, switch to a known-good tag and redeploy.

## Version history

| Version | Main features |
| --- | --- |
| 1.3.10 | Name-sorted tags, separate article metadata and tags, an RSS link beside the footer credits with spacing, scoped metadata styles to fix syntax-highlighting collisions, and refreshed stylesheet caching. |
| 1.3.9 | Global header search, compact mobile navigation and a separate article TOC, improved home cards and recent updates, RSS subscriptions, estimated reading time and genuine update dates, image and code reading improvements, bounded pageview fallback, and category sorting. |
| 1.3.8 | Use the complete footer on blog overview, tag lists and detail pages, and archives; retain optional site views, and wrap footer content according to the available width when the directory is expanded or collapsed. |
| 1.3.7 | Move the whole-directory toggle to the sidebar heading; align footer spacing, recent-card order, tag tie-breaking, and built-in page labels. |
| 1.3.6 | Add opt-in native site-wide views, independently configurable from article views and sharing one counting request; disabled by default. Other features and layout remain unchanged. Add a desktop category-sidebar collapse/expand toggle while preserving mobile navigation. Add optional project overview links. |
| 1.3.5 | Align release metadata and documentation; add optional footer copyright text and URL, blank by default with no forced author attribution. Other features and layout are unchanged. |
| 1.3.4 | Link the header Pine badge and footer Theme Pine credit to the theme repository; link Powered by Hexo to Hexo’s official site without changing the page layout |
| 1.3.3 | Move the independent appearance toggle to the far right after the Pine badge, and allow narrow navigation to scroll horizontally; appearance behavior and configuration are unchanged |
| 1.3.2 | Local full-text search, About page guestbook, light/dark switch |
| 1.3.1 | Back-to-top control with keyboard and reduced-motion support |
| 1.3.0 | Simplified Chinese, Traditional Chinese and English interfaces |
| 1.2.x | Tag index, tag details, navigation and layout refinements |
| 1.1.x | Templates, styles, scripts and Markdown support refinements |
| 1.0.0 | First independent Pine theme release |

**Current release: [1.3.10](https://github.com/dreamay/hexo-theme-pine/releases/tag/v1.3.10).** See the official release notes for feature details.

## Open source and contributions

Pine is released under the MIT license. Use, modify or redistribute the theme code while retaining its copyright and license notices. The theme license does not automatically grant rights to the demo blog's content or other author projects.

- [Source code](https://github.com/dreamay/hexo-theme-pine)
- [Issue tracker](https://github.com/dreamay/hexo-theme-pine/issues)
- [Releases](https://github.com/dreamay/hexo-theme-pine/releases)
