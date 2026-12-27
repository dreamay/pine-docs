## Static output
Run `hugo --minify` and publish only `public/` to GitHub Pages or your preferred static hosting provider. Configure your actual `baseURL`, including any path prefix and trailing slash. The Hugo project, Markdown source and credentials are not required in the published site.

This edition begins at 1.3.4 to align with Pine for Hexo, with an independent release lifecycle. The Hexo theme and any existing Hexo sites remain independent.

MIT License · Copyright (c) 2026 MXSONG. The original Pine design, SVGs, CSS and browser logic are reused under the MIT license and the Hugo generator is implemented independently. The author's blog content is not included.
## GitHub Pages and other hosts
Install Hugo in CI (at least 0.158.0; pin a tested version), check out theme submodules, and run hugo --minify. Publish public/ as the Pages artifact. Configure custom domains in the hosting provider and DNS. On Vercel or Netlify use the Hugo/static site preset, build command hugo --minify and output directory public. No npm or Hexo is required.
## Before publishing
Check the homepage, articles, navigation, categories, tags, local search, sitemap, RSS and real baseURL. Keep backups and handle old routes/comment migrations separately. Inspect public/ to ensure everything inside is intended for publication.
