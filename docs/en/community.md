Pine supports optional [Giscus](https://giscus.app/) comments. GitHub Discussions stores comments instead of the static Markdown files. Visitors sign in with GitHub to leave a message.

## Create a comment repository

1. Create a public GitHub repository for discussions. Do not use your private blog source repository.
2. Enable Discussions in the repository settings.
3. Install the [Giscus GitHub App](https://github.com/apps/giscus) for that public repository.
4. Open [giscus.app](https://giscus.app/) and select your repository and discussion category to retrieve their IDs.
5. Put the corresponding values in your site's `_config.pine.yml`.

## Configure post comments

These values are placeholders; replace them with your own information. Never paste GitHub access tokens or passwords.

```yaml
comments:
  enable: true
  repo: YOUR_ACCOUNT/YOUR_PUBLIC_DISCUSSIONS_REPO
  repo_id: YOUR_REPO_ID
  category: Announcements
  category_id: YOUR_CATEGORY_ID
```

Pine uses the post slug as the discussion mapping. If the URL or host changes, keep the slug and discussion repository settings stable to preserve existing comments. Giscus can create the corresponding Discussion when someone first comments.

If the comment interface does not appear, check the fields, whether Discussions are enabled, Giscus App repository access and network availability.

## About page guestbook

Pine 1.3.2 adds an About page guestbook below the introduction, independent of post comments. It uses the existing Giscus configuration and is disabled by default.

```yaml
guestbook:
  enable: true
```

The guestbook uses a fixed discussion key, `pine-guestbook:about`, to share one conversation between the primary site and backup mirrors. A visitor still signs in with GitHub. Enabling the guestbook does not change existing post comments.

## Moderation and privacy

Comments are public discussions. Visitors should never post passwords, verification codes or private information. Administrators can moderate spam in the repository's Discussions tab. You do not need to add an OAuth secret, GitHub token or password to Pine's configuration.

Disable comments if not needed:

```yaml
comments:
  enable: false
```

Disabling the feature does not delete existing GitHub discussions.
