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
    site_enable: false
```

Configure your own Giscus repository and IDs from [giscus.app](https://giscus.app/) to enable GitHub Discussion comments. The About guestbook uses the independent term `pine-guestbook:about`; article terms use `pine:` plus the Hugo content path. Never put GitHub secrets or passwords in configuration. The optional third-party view counter reports unavailable on failure and is not unique-visitor analytics.

`params.pageview.enable` controls article views; `params.pageview.site_enable` (new in 1.3.6) controls the site-wide footer counter. They are independent and disabled by default. When enabled, article and site views share a real third-party PV request, with at most one report per real content page visit and separate statistics per domain. Failures show unavailable without preventing reading.
