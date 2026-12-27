## Independent versions
Pine for Hugo 1.0.0 starts its independent lifecycle. It does not change Pine for Hexo 1.3.x or existing Hexo sites. See [Hugo releases](https://github.com/dreamay/hugo-theme-pine/releases).
## Upgrade safely
Back up the site's Markdown and configuration. Review the release notes. For a submodule installation, fetch tags and check out the target version, then commit the submodule pointer in the site repository. For example once the target release exists:
```bash
git -C themes/hugo-theme-pine fetch --tags
git -C themes/hugo-theme-pine checkout v1.0.0
hugo server
hugo --minify
```
Merge settings into params in the site's hugo.yaml, not Hexo's _config.pine.yml. Keep your content, domain and comments. Preview and verify before deploying public/. To roll back, restore the previous theme version and rebuild.
