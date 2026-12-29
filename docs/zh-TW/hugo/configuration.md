## 主題引數
在站點根目錄的 `hugo.yaml` 下維護 `params`；完整預設值見主題根目錄 `hugo.yaml`。

```yaml
params:
  profile:
    enable: true
    name: Your Name
    bio: 技術筆記與生活記錄
    tagline: 技術與生活
    logo: ""
    avatar: /pine.svg
    hero_image: ""
    hero_title: "記錄技術，也記錄生活。"
    contacts:
      - name: GitHub
        url: https://github.com/yourname
  footer_brand: "Your Name · 我的部落格"
  main_sections: [blog, posts]
  blog_path: blog
  group_order: [Hugo, 開發筆記]
  article_order: [first-note]
  featured_categories: [Hugo]
  pinned_articles: [first-note]
  pinned_limit: 6
  recent_limit: 6
  color_mode: true
  back_to_top: true
  search_full_text: true
  article_tags: true
  tag_nav: true
  tag_pages: true
  tag_exclude: []
  projects_title: 專案
  projects_intro: 開源作品與專案
  projects:
    - name: 示例專案
      description: 一個開源專案
      url: https://example.org/
      intro_url: /projects/my-tool/
      tags: [Hugo, Go]
  friends:
    - name: 朋友的部落格
      description: 技術與生活
      url: https://example.org/
      icon: ""
  resources:
    - name: Hugo
      url: https://gohugo.io/
```

`profile.logo`、`favicon`、`avatar`、`hero_image` 可指向本地靜態資源或 HTTPS 圖片；預設使用 Pine 自帶 SVG。專案和友鏈內容由站點自行配置，不包含主題作者的個人專案。頂部 Pine 與底部 Theme Pine 連結到 Hugo 主題倉庫，Powered by Hugo 連結到官網。

`color_mode: false` 固定淺色；`back_to_top: false` 關閉回到頂部；`search_full_text: false` 僅搜尋標題，不生成全文索引。全文索引按需載入、同源訪問且僅包含公開文章的標題、分類、連結與渲染文本；`search: false`、`noindex: true`、`hidden: true` 的文章及草稿不進入全文索引（文章目錄標題在實際公開頁面仍可能顯示）。不要把隱藏 HTML 當作私密內容。

`tag_nav: false` 隱藏頂部標籤選單，`tag_pages: false` 關閉主題標籤瀏覽入口，`article_tags: false` 隱藏文章標籤。Hugo 自身的 taxonomy 路由需要通過 Hugo taxonomies/disableKinds 配置控制；`tag_exclude` 僅影響主題顯示，不更改文章 metadata。Sitemap 由 Hugo 生成；不希望某頁進入 sitemap 時使用 Hugo front matter `sitemap: {disable: true}`，同時可設 `noindex: true`。

## 文章展示與順序

預設按介面語言對分類名稱排序（簡體中文按拼音），未分類放在最後；組內文章按發布時間倒序。已有 `group_order` 與 `article_order` 可以覆蓋預設順序。

最近更新按發布時間從新到舊展示，包含符合排序的置頂文章；置頂區獨立保留。文章卡片優先顯示填寫的 description，未填寫時回退正文摘要；卡片保持統一尺寸。

## 選用頁尾版權

在站點設定中設定 `footer_copyright` 為自己的版權宣告，並可選擇設定 `footer_copyright_url`。預設兩項留空，不強制顯示主題作者歸屬。僅設定文字時顯示為純文字；同時設定網址時可點擊。

```yaml
params:
  footer_copyright: "© 2026 Your Name"
  footer_copyright_url: "https://example.org/"
```

每個專案可選設定 `intro_url`（1.3.6 新增），可指向站點內獨立簡介頁或 HTTP(S) 連結。填寫後在「檢視專案」左側顯示「專案簡介」，不填時保持原專案卡片。
