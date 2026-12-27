## Comments, guestbook and pageviews


```yaml
params:
  comments:
    enable: false
    repo: ""
    repo_id: ""
    category: Announcements
    category_id: ""
  guestbook:
    enable: false
  pageview:
    enable: false
```

Configure your own Giscus repository and IDs from [giscus.app](https://giscus.app/) to enable GitHub Discussion comments. The About guestbook uses the independent term `pine-guestbook:about`; article terms use `pine:` plus the Hugo content path. Never put GitHub secrets or passwords in configuration. The optional third-party view counter reports unavailable on failure and is not unique-visitor analytics.
