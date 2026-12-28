建议先查看 [GitHub Releases](https://github.com/dreamay/hexo-theme-pine/releases) 和当前分支版本，备份博客源码与自定义配置，然后在本地预览升级后的站点。

## 通过 Git 更新主题

如果 Pine 安装在 `themes/pine/`，可以拉取标签并切换到指定正式版本：

```bash
git -C themes/pine fetch --tags
git -C themes/pine checkout v1.3.8
npm ci --prefix themes/pine
npm ci
npx hexo clean
npx hexo generate
npx hexo server
```

将示例版本号替换为所需已发布版本。对于把 Pine 作为依赖安装的站点，应按站点自己的依赖管理方式更新版本，并提交更新后的锁定文件。

## 升级检查清单

1. 对比新默认配置与站点根目录 `_config.pine.yml`，添加必要的新字段。
2. 保留文章文件、图片、分类、日期、站点 URL 和评论仓库设置。
3. 检查三种语言界面、文章目录、代码高亮、标签、留言及移动端使用体验。
4. 确认生成站点的链接没变，再发布静态成品。
5. 若发现问题，切回已验证的旧版标签并重新部署。

## 版本概览

| 版本 | 主要内容 |
| --- | --- |
| 1.3.8 | 完整页脚覆盖博客概览、标签（含详情）与归档，保留可选全站访问量；页脚根据目录展开或折叠后的内容宽度自动换行。 |
| 1.3.7 | 目录整栏按钮移至左侧目录区；统一页脚间距、近期文章卡片顺序、标签同数排序与内置页面标题。 |
| 1.3.6 | 新增原生可选全站访问量，与文章阅读量独立开关、共用一次访问计数请求，默认关闭。保留其他功能及布局。 新增桌面左侧分类目录收起／展开，保留移动端目录交互。 增加可选项目简介链接。 |
| 1.3.5 | 发布信息与文档同步；新增可选页脚版权文字及链接，默认空，不强制显示作者归属。其余功能与布局不变。 |
| 1.3.4 | 顶部 Pine 标牌与页脚 Theme Pine 链接到主题仓库，Powered by Hexo 链接到 Hexo 官网；不改变页面布局 |
| 1.3.3 | 顶部明暗切换按钮移至 Pine 标牌之后的最右侧，窄屏导航可横向滚动；交互及配置不变 |
| 1.3.2 | 本地全文搜索、关于页留言板及明暗切换 |
| 1.3.1 | 回到顶部功能，键盘和减少动态效果支持 |
| 1.3.0 | 简体中文、繁體中文、英文界面 |
| 1.2.x | 标签汇总页、词条详情、导航与展示优化 |
| 1.1.x | 模板、样式、前端脚本与 Markdown 支持改进 |
| 1.0.0 | 独立 Pine 主题正式发布 |

**当前版本：[1.3.8](https://github.com/dreamay/hexo-theme-pine/releases/tag/v1.3.8)。** 更多内容请查看正式发行说明。

## 开源与贡献

Pine 以 MIT 许可证发布。你可以在保留版权及许可声明的前提下使用、修改、分发主题代码。主题许可不自动覆盖演示博客或作者其他项目的独立内容。

- [源码仓库](https://github.com/dreamay/hexo-theme-pine)
- [问题反馈](https://github.com/dreamay/hexo-theme-pine/issues)
- [发布记录](https://github.com/dreamay/hexo-theme-pine/releases)
