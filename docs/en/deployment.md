Pine generates standard static web pages. A hosting platform does not need to run a database; serve Hexo's build directory.

## Build the site

Run this command sequence in the site root:

```bash
npm ci
npx hexo clean
npx hexo generate
```

The build output is `public/`. Verify that it contains `index.html`, `blog/index.html` and the theme assets.

## GitHub Pages

For an independent source repository, sync generated `public/` files to a repository that can be publicly accessed. A simpler option is to publish a GitHub Actions Pages artifact:

1. Push the Hexo site and dependency lockfile to GitHub; never commit secrets.
2. In repository Settings → Pages, select GitHub Actions as the deployment source.
3. Create a workflow to check out the site (including any necessary theme source), install locked dependencies, build Hexo, upload the `public/` Pages artifact and deploy.
4. Confirm the configured site URL matches the deployment location and visit the returned Pages URL.

Example for a repository project site:

```yaml
url: https://YOUR_ACCOUNT.github.io/YOUR_REPO
root: /YOUR_REPO/
```

A custom domain or user site normally uses `root: /` and the actual HTTPS address. See the [GitHub Pages documentation](https://docs.github.com/pages) for custom domain setup.

## Vercel / Netlify

Both platforms can host Hexo output. Connect your own source repository for builds or deploy a verified static output directly.

| Setting | Value |
| --- | --- |
| Install | `npm ci` |
| Build command | `npx hexo clean && npx hexo generate` |
| Output directory | `public` |
| Node.js | 22 or a newer compatible version |

Ensure the theme and its locked dependencies are available. Do not publish the entire source repository. For multiple hosts or backups, deploy the same tested set of static files.

## Sitemap and indexing

Pine generates a sitemap and robots file. In production, use `noindex: false` and configure the main domain as `url`. Check the generated `/sitemap.xml` before submitting it to search engines. Backup mirrors can use canonical links pointing to the primary site to reduce duplicate-content effects. Indexing is controlled by the search engine.

## Security and rollback

- Keep private maintenance notes, original files and credentials outside the public build.
- Store CI deployment credentials in platform-managed Secrets, never in client configuration.
- Verify generated files, links, comments and mobile usability after deployment.
- Do not delete a working deployment if a build fails; inspect the logs, fix the problem and deploy again.
