Pine 使用可选的 [Giscus](https://giscus.app/) 评论。评论数据由 GitHub Discussions 持久化，而不是写入静态 Markdown。访客需要登录 GitHub 才能留言。

## 创建评论仓库

1. 建立一个用于公开讨论的 GitHub 仓库，不建议用私人博客原稿仓库。
2. 在仓库设置里启用 Discussions。
3. 在该公开仓库授权安装 [Giscus GitHub App](https://github.com/apps/giscus)。
4. 打开 [giscus.app](https://giscus.app/)，根据页面引导选择仓库和讨论分类，获取对应的仓库 ID 和分类 ID。
5. 将这些值填入站点根目录的 `_config.pine.yml`。

## 配置文章评论

以下仅是字段占位符，请替换成自己的信息；不要粘贴 GitHub 访问令牌或密码。

```yaml
comments:
  enable: true
  repo: YOUR_ACCOUNT/YOUR_PUBLIC_DISCUSSIONS_REPO
  repo_id: YOUR_REPO_ID
  category: Announcements
  category_id: YOUR_CATEGORY_ID
```

主题以文章 slug 匹配专属讨论，因此文章地址或托管域名变化时，只要 slug 和仓库配置保持一致，即可保留原评论。首次评论可能会由 Giscus 自动创建对应的 Discussion。

如果评论界面没有出现，检查配置字段、Discussion 是否开启、Giscus App 仓库权限及当前浏览器网络访问。

## 关于页留言板

Pine 1.3.2 增加关于页留言板，位于介绍正文下方，与文章评论独立。它复用前面的 Giscus 配置，默认关闭，通过如下开关启用：

```yaml
guestbook:
  enable: true
```

留言板使用固定的独立讨论标识 `pine-guestbook:about`，同一留言板可以在主站和备用站共享讨论。访客仍需登录 GitHub。启用留言板并不意味着已有文章评论会发生改变。

## 管理与隐私

评论是公开讨论，访客应避免发表密码、邮箱验证码和私人信息。管理员可在评论仓库的 Discussions 里处理垃圾留言。Giscus 不需要将站主的 OAuth 密钥、GitHub Token 或密码写入主题配置。

若站点无需评论，设置：

```yaml
comments:
  enable: false
```

关闭评论不会删除 GitHub 已存在的讨论。
