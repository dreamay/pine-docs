## Why do I still see the old theme?

Confirm the root `_config.yml` specifies `theme: pine`, the theme exists under `themes/pine` and the EJS renderer is installed. Then run `npx hexo clean && npx hexo generate`.

## Why did my configuration change not take effect?

The site config is root `_config.yml` and theme overrides belong in root `_config.pine.yml`. Check YAML indentation, field names and whether the correct generated version is deployed.

## Why is a post missing from the sidebar?

Check that its file is under `source/_posts/`, the front matter is valid and the post is published rather than a draft. Ensure the original was not accidentally put in the theme directory.

## How do categories differ from tags?

Categories primarily group the article tree, and Pine uses the first category for the directory. Tags may connect articles across categories. Tag pages do not change post categories. Check `tag_pages`, `tag_nav`, `article_tags` and `tag_exclude`.

## Does search require an API key?

Pine 1.3.1's title search works in the browser. Pine 1.3.2's local full-text search also requires no backend or API key. It falls back to title filtering if the index is unavailable. Set `search_full_text: false` to disable the full-text feature.

## Why can't visitors comment anonymously?

Pine uses Giscus and GitHub authentication. Visitors must sign in with GitHub. Check service availability and discussion repository settings. Pine does not store account passwords.

## Why are pageviews unavailable?

Pageviews rely on a third-party counting API, so an unavailable service or network error shows a notice without preventing reading. Disable both `pageview.enable` and `pageview.site_enable` if you do not need statistics.

## Why do styles or images return 404 after deployment?

Check the configured `url`, `root` and actual hosting path. A GitHub Pages project site is usually not hosted at the domain root. Verify the required assets exist in `public/` and were included in deployment.

## Do I lose posts when changing the theme?

Pine does not require placing original posts inside the theme repository. A normal upgrade replaces the theme and dependencies, while the blog source stays with the site. Always back up and verify configuration and existing links.

## How do I report an issue?

Visit [GitHub Issues](https://github.com/dreamay/hexo-theme-pine/issues) and provide the Pine, Hexo and Node.js versions, reproduction steps, expected behavior and relevant errors. Check screenshots and logs for credentials, private email addresses and session information before posting.
