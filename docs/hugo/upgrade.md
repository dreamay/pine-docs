## 独立版本
Hugo Pine 1.3.4 是与 Hexo Pine 1.3.4 对齐的独立 Hugo 首版；两者独立维护，已有 Hexo 站点不受影响。查看 [Hugo 版本发布](https://github.com/dreamay/hugo-theme-pine/releases)。
当前版本：[1.3.5](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.5)。发布信息与文档同步；新增可选页脚版权文字及链接，默认空，不强制显示作者归属。其余功能与布局不变。

## 升级步骤
备份网站配置及 Markdown，阅读目标版本说明。若以 Git 子模块安装，在主题目录拉取并切换到明确发布的版本，然后提交站点的子模块指针。例如在目标版本发布后执行：
```bash
git -C themes/hugo-theme-pine fetch --tags
git -C themes/hugo-theme-pine checkout v1.3.5
hugo server
hugo --minify
```
不要将旧 Hexo 的 `_config.pine.yml` 直接作为 Hugo 配置使用。将需要的参数合并到站点根 `hugo.yaml` 的 `params`，保留自己的文章、站点地址及评论设置。验证后部署 public；回退时切换到此前主题版本并重建。
