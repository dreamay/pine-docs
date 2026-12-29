Pine 将站点基本信息和主题个性化分为两个配置文件。推荐始终在站点根目录覆写主题配置，升级时避免丢失自己的设置。

## 站点基本信息

站点根目录 `_config.yml`：

```yaml
title: 知识笔记
subtitle: 技术与生活
description: 记录学习与实践
author: Your Name
language: zh-CN
url: https://example.com
theme: pine
```

顶部的站名使用 `title`。主题会读取 Hexo 的语言与 URL 设置。

## 首页个人信息

`_config.pine.yml` 示例：

```yaml
profile:
  enable: true
  name: Your Name
  avatar: /images/avatar.png
  bio: 记录长期积累
  tagline: 技术与生活
  logo: /images/logo.svg
  favicon: /images/favicon.png
  hero_image: /images/forest.jpg
  hero_eyebrow: My Notes
  hero_title: 读书、思考、实践
  intro: 把经验整理成可复用的知识。
  hero_status: 持续更新
  contacts:
    - name: GitHub
      url: https://github.com/example
footer_brand: My Notes
```

图片放在 `source/images/`，或配置可公开访问的 HTTPS 图片链接。留空的头像用 Pine 标志，留空的主页标题等使用主题默认的翻译。个人卡片默认关闭。

## 文章展示与顺序

```yaml
group_order: [数据库, Linux, 生活]
article_order: [mysql-notes, linux-notes]
featured_categories: [数据库, Linux]
featured_labels:
  数据库: 技术笔记
pinned_limit: 6
recent_limit: 6
pinned_articles: [mysql-notes]
```

分类、文章和主页专题优先按所配置的顺序；未指定的文章仍保留默认排序。置顶和最近文章上限接受整数 3–6，默认均为 6。置顶采用文章 slug，也支持文章 Front Matter 中的 `pin`。

默认按界面语言对分类名称排序（简体中文按拼音），未分类放在最后；组内文章按发布时间倒序。已有 `group_order` 与 `article_order` 可以覆盖默认顺序。

最近更新按发布时间从新到旧展示，包含符合排序的置顶文章；置顶区单独保留。文章卡片优先显示填写的 description，未填写时回退正文摘要；卡片保持统一尺寸。

## 页面与导航

| 位置 | 默认页面 |
| --- | --- |
| 首页 | `/` |
| 博客目录 | `/blog/` |
| 标签汇总 | `/tags/` |
| 项目 | `/projects/` |
| 归档 | `/archive/` |
| 友链 | `/links/` |
| 关于 | `/about/` |

标签菜单可以独立控制。其他主页面自动生成，无需为每个地址手动创建 Markdown。要自定义关于页正文，可创建 `source/about/index.md`，内容以 Markdown 编写。

```yaml
about_title: 关于本站
about_intro: 认识我，认识这个博客
about_custom_layout: false
legacy_routes: false
noindex: false
```

开启 `legacy_routes` 会生成旧 `/knowledge/` 兼容跳转。正式站保持 `noindex: false`；测试站可以改为 `true`，但该选项不是访问权限控制。

## 项目与友链

```yaml
projects_title: 我的作品
projects_intro: 分享自己维护的项目
project_categories: [开源项目]
projects:
  - name: My Tool
    description: 一个简单的工具
    url: https://github.com/example/tool
    intro_url: /projects/my-tool/
    tags: [JavaScript, 开源]
friends:
  - name: 朋友的博客
    description: 技术与随笔
    url: https://example.org/
    icon: https://example.org/favicon.ico
resources:
  - name: Hexo
    description: 静态博客框架
    url: https://hexo.io/
```

项目按配置顺序展示，友链可指定网站图标；资源独立展示。主题不会默认展示安装者无关的项目和联系方式。项目专题使用现有分类名称。

每个项目可选配置 `intro_url`（1.3.6 新增），可指向站点内独立简介页或 HTTP(S) 链接。填写后在「查看项目」左边显示「项目简介」，不填时保持原项目卡片。

## 完整配置对照

点击 [配置索引](../reference/) 可查全部默认字段、类型和使用说明。

## 可选页脚版权

在站点配置中设置 `footer_copyright` 为你自己的版权声明，并可选设置 `footer_copyright_url`。默认两项为空，不强制显示主题作者归属。仅设置文字时显示为普通文本；同时设置网址时可点击。

```yaml
footer_copyright: "© 2026 Your Name"
footer_copyright_url: "https://example.org/"
```
