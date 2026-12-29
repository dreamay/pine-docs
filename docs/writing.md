Pine 的文章由 Hexo 管理，不需要数据库。源文件保留在 `source/_posts/` 中，渲染后的文章地址为 `/blog/<slug>/`。

## 创建和组织文章

```markdown
---
title: MySQL 使用笔记
date: 2026-01-01 10:00:00
categories:
  - 数据库
tags:
  - MySQL
  - SQL
pin: false
---

## 准备工作

这里开始写正文……

<!-- more -->

下面是更完整的介绍。
```

标题、日期、分类和标签使用 Hexo 的 Front Matter。建议保持文件名及 slug 稳定，避免已有链接发生变化。Pine 的分类目录以文章第一项分类为主。

## 分类、标签与置顶

```yaml
# _config.pine.yml
article_tags: true
tag_pages: true
tag_nav: true
tag_exclude: [imported]
pinned_limit: 6
pinned_articles: [mysql-notes]
```

- 分类用于构建侧边栏文章组与博客目录。
- 标签用于横跨分类关联相似文章，可同时填写多个。
- `tag_nav: false` 仅隐藏顶部标签菜单；`tag_pages: false` 关闭标签详情及汇总；`article_tags: false` 隐藏文章标签。
- 置顶既可在主题配置中按 slug 定序，也可在单篇文章的 Front Matter 中用 `pin: true` 或正数设置优先级。显式列表优先，其他置顶按数值排序。

默认按界面语言对分类名称排序（简体中文按拼音），未分类放在最后；组内文章按发布时间倒序。已有 `group_order` 与 `article_order` 可以覆盖默认顺序。

写作时可添加 `description` 作为首页文章卡片的摘要，并用 `updated` 明确记录文章更新时间。只有与 `date` 不同时才显示更新时间；阅读时长由原始 Markdown 估算。

## Markdown 与代码

Pine 配合 Hexo 的默认 Marked 渲染器，支持常规 Markdown、GFM 表格、任务列表、代码块和图片。章节目录从渲染后的标题自动提取。

````markdown
## SQL 示例

```sql
SELECT id, name FROM users ORDER BY id;
```

| 字段 | 类型 |
|:--|:--|
| id | INT |
| name | VARCHAR |

- [x] 已完成
- [ ] 待补充
````

代码块提供复制，较窄屏幕中的表格可横向滚动。

## 数学、脚注和流程图

主题默认打开三项扩展，可按需要单独关闭：

```yaml
markdown:
  footnotes: true
  math: true
  mermaid: true
```

````markdown
这是一段文字。[^1]

[^1]: 脚注示例。

行内公式：$E=mc^2$

```mermaid
graph TD
  A[开始] --> B[读取数据]
  B --> C[完成]
```
````

公式、图表相关资源仅在使用对应语法的页面生成，图表渲染失败时保留源代码。其他非标准 Markdown 插件语法请按对应插件说明配置。

## 图片与图集

把公开图片放入站点 `source/images/`，通过 Markdown 引用路径。若站点部署于子路径，请检查图片的实际生成 URL。

```markdown
![说明](/images/example.png)
```

也支持文章 Front Matter 的 `photos` 图集：

```yaml
photos:
  - /images/photo01.jpg
  - https://example.org/photo02.jpg
```

静态页面上的图片对访客公开，不要把私人原图或凭据放进站点资源目录。
