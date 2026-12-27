## Why does the build fail?
Use Hugo 0.158.0 or later; the tested version is standard Hugo 0.173.1. Confirm theme: hugo-theme-pine matches the theme folder. If the submodule is missing, run git submodule update --init --recursive.
## Can I install the Hexo edition directly?
No. Both editions share the visual design but use independent generators, templates, configuration, content paths and comment mappings. Hugo does not require npm. When migrating, validate the content, URLs and comments in a new site first.
## Why do Blog, About or Projects return 404?
Keep the corresponding exampleSite scaffolds and their layout fields. The default article path is content/blog; for content/posts set params.blog_path to posts and provide a section entry.
## Why can I not find a post in search?
Check draft, search: false, noindex: true, hidden: true, then verify pine-search.json is accessible and search_full_text enabled. Excluding search does not make a published page private.
## Where are the comments?
Enable comments and supply a valid public Giscus repository and matching IDs. Enable guestbook separately for the About page. Invalid configuration does not show a working comment widget.
## Why is the URL or path wrong?
Correct baseURL including any subdirectory and trailing slash, rebuild and publish all of public/. Do not use the Hexo root setting.
