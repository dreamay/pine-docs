## 独立版本
Hugo Pine 1.3.4 是与 Hexo Pine 1.3.4 对齐的独立 Hugo 首版；两者独立维护，已有 Hexo 站点不受影响。查看 [Hugo 版本发布](https://github.com/dreamay/hugo-theme-pine/releases)。
当前版本：[1.3.10](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.10)。标签按名称排序；文章元信息与标签分行；RSS 移至页脚右侧并留出间距；修复代码高亮与元信息的样式冲突并刷新 CSS 缓存。
上一版本：[1.3.9](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.9)。全站顶栏搜索、移动导航与独立文章目录、首页卡片与最近更新优化、RSS 订阅、阅读时间及真实更新时间、图片与代码阅读体验、访问量超时回退和分类排序。
上一版本：[1.3.8](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.8)。完整页脚覆盖博客概览、标签（含详情）与归档，保留可选全站访问量；页脚根据目录展开或折叠后的内容宽度自动换行。
更早版本：[1.3.7](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.7)。目录整栏按钮移至左侧目录区；统一页脚间距、近期文章卡片顺序、标签同数排序与内置页面标题。
更早版本：[1.3.6](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.6)。新增原生可选全站访问量，与文章阅读量独立开关、共用一次访问计数请求，默认关闭。保留其他功能及布局。新增桌面左侧分类目录收起／展开，保留移动端目录交互。 增加可选项目简介链接。

## 升级步骤
备份网站配置及 Markdown，阅读目标版本说明。若以 Git 子模块安装，在主题目录拉取并切换到明确发布的版本，然后提交站点的子模块指针。例如在目标版本发布后执行：
```bash
git -C themes/hugo-theme-pine fetch --tags
git -C themes/hugo-theme-pine checkout v1.3.10
hugo server
hugo --minify
```
不要将旧 Hexo 的 `_config.pine.yml` 直接作为 Hugo 配置使用。将需要的参数合并到站点根 `hugo.yaml` 的 `params`，保留自己的文章、站点地址及评论设置。验证后部署 public；回退时切换到此前主题版本并重建。
