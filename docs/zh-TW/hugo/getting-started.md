> 這裡是 Hugo 版 Pine，版本 1.3.10。Hexo 與 Hugo 獨立安裝，不混用配置和命令。

## 先執行示例站
建議 Hugo **0.158.0 或更高**；本主題使用官方 Hugo 0.173.1 標準版在 Linux 驗證。安裝 Hugo 請參考 [官方安裝說明](https://gohugo.io/installation/)。

```bash
git clone https://github.com/dreamay/hugo-theme-pine.git
cd hugo-theme-pine/exampleSite
hugo server --themesDir ../..
```

開啟終端提示的地址（通常為 <http://localhost:1313/>）。示例中包含三篇原創 Markdown 文章、專案和友鏈。

## 安裝到自己的 Hugo 網站
```bash
hugo new site my-blog --format yaml
cd my-blog
git init
git submodule add https://github.com/dreamay/hugo-theme-pine.git themes/hugo-theme-pine
git -C themes/hugo-theme-pine checkout v1.3.10
```

把示例站檔案複製到新站點（新站點中沒有舊文章時）：

```bash
cp themes/hugo-theme-pine/exampleSite/hugo.yaml hugo.yaml
cp -R themes/hugo-theme-pine/exampleSite/content/. content/
```

在站點根目錄的 `hugo.yaml` 修改：

```yaml
baseURL: https://your-domain.example/
title: 我的部落格
theme: hugo-theme-pine
defaultContentLanguage: zh-cn
locale: zh-CN
enableRobotsTXT: true

taxonomies:
  category: categories
  tag: tags
```

`defaultContentLanguage` 用 `zh-cn`（簡體）、`zh-tw`（繁體）或 `en`（英文）；`locale` 相應為 `zh-CN`、`zh-TW` 或 `en-US`。主題 UI 文案位於 `i18n/`；文章標題、正文、分類、專案和個人資訊不自動翻譯。

如果已有 Hugo 網站，請在自己的配置中合併上面的主題配置，勿覆蓋已有內容。主題預設將 `content/blog/`、`content/posts/` 下的普通頁面視為文章；建議統一使用 `content/blog/`。複製或建立示例中的 `content/blog/_index.md`、`archive.md`、`projects.md`、`links.md`、`about.md`，保留它們的 layout 欄位，以便導航對應頁面實際存在。若使用 `posts/` 作為部落格入口，將 `params.blog_path` 改為 `posts`。

```bash
hugo server
hugo --minify
```
