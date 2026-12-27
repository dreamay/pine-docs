## Independent versions
Pine for Hugo launches at 1.3.4 to align with Pine for Hexo and is maintained independently. It does not change Pine for Hexo 1.3.x or existing Hexo sites. See [Hugo releases](https://github.com/dreamay/hugo-theme-pine/releases).
Current release: [1.3.5](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.5). Align release metadata and documentation; add optional footer copyright text and URL, blank by default with no forced author attribution. Other features and layout are unchanged.

## Upgrade safely
Back up the site's Markdown and configuration. Review the release notes. For a submodule installation, fetch tags and check out the target version, then commit the submodule pointer in the site repository. For example once the target release exists:
```bash
git -C themes/hugo-theme-pine fetch --tags
git -C themes/hugo-theme-pine checkout v1.3.5
hugo server
hugo --minify
```
Merge settings into params in the site's hugo.yaml, not Hexo's _config.pine.yml. Keep your content, domain and comments. Preview and verify before deploying public/. To roll back, restore the previous theme version and rebuild.
