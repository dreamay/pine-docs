## 启动后仍看到旧主题？

确认站点根目录 `_config.yml` 里为 `theme: pine`，主题位于 `themes/pine`，已安装 EJS 渲染器。然后执行 `npx hexo clean && npx hexo generate`。

## 修改配置后为什么没有变化？

站点配置是根目录 `_config.yml`；主题配置推荐放在根目录 `_config.pine.yml`。请检查 YAML 缩进、字段名和当前部署是否为新生成版本。

## 文章在侧边栏找不到？

确认文件位于 `source/_posts/`、Front Matter 合法、文章已发布且不是草稿。检查是否将原文件错误放到了主题目录。

## 分类和标签有什么区别？

分类主要用于文章树分组，每篇文章可以根据主题逻辑使用第一项分类；多个标签可以跨分类关联文章。标签页面显示不等于修改文章分类。检查 `tag_pages`、`tag_nav`、`article_tags` 和 `tag_exclude`。

## 搜索功能需要 API 密钥吗？

现有 Pine 1.3.1 的标题搜索在浏览器运行。1.3.2 的本地全文搜索无需另建服务器或输入 API 密钥。若索引不可用会回退到标题过滤。要禁用全文搜索，设置 `search_full_text: false`。

## 为什么不能匿名留言？

当前评论服务为 Giscus，其身份认证依赖 GitHub。访客需要 GitHub 账号登录。检查服务可访问性与讨论仓库设置。Pine 本身不保存账号密码。

## 为什么阅读量显示暂不可用？

阅读量依赖第三方计数接口，网络错误或服务临时不可用时会显示提示。文章正常阅读不受影响。无需统计时，将 `pageview.enable` 和 `pageview.site_enable` 都设置为 `false`。

## 部署后样式或图片 404？

核对站点 `url`、`root` 和实际托管路径。GitHub Pages 的仓库项目站点一般不是域名根目录。还要确认 `public/` 中包含相关资源，部署过程中没有漏传。

## 更换主题会丢失文章吗？

Pine 不要求把原始文章放进主题仓库。正常升级只替换主题代码和依赖，Markdown 原稿仍由站点管理。请在升级前备份并检查自定义配置与已有链接。

## 如何提交反馈？

前往 [GitHub Issues](https://github.com/dreamay/hexo-theme-pine/issues)，提供 Pine 和 Hexo 版本、Node.js 版本、复现步骤、预期表现及必要错误信息。发出截图或日志前请检查是否包含密钥、私人邮件地址和会话信息。
