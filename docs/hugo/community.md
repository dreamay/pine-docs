## 评论、留言板与阅读量
默认关闭第三方服务。要使用 Giscus，请自行创建公开评论仓库、启用 Discussions，按 [Giscus 官方配置](https://giscus.app/) 获取对应 ID：

```yaml
params:
  comments:
    enable: true
    repo: yourname/blog-comments
    repo_id: YOUR_REPOSITORY_ID
    category: Announcements
    category_id: YOUR_CATEGORY_ID
  guestbook:
    enable: true
  pageview:
    enable: false
```

留言板与文章评论使用不同讨论标识：关于页为固定 `pine-guestbook:about`，文章为 `pine:` 加 Hugo 内容路径。修改内容路径时应考虑讨论迁移。评论者需要 GitHub 登录，评论内容在自己的 Discussions 仓库中。不要把 GitHub Token 或密码写到站点配置。阅读量启用后使用兼容不蒜子的第三方接口，并非独立读者数；服务失败显示暂不可用。
