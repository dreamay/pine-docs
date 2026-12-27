## Hugo 原生站點設定
| 欄位 | 用途 |
|---|---|
| baseURL | 完整公開地址與末尾斜槓 |
| title | 站點標題 |
| theme | hugo-theme-pine |
| defaultContentLanguage / locale | UI 語言與 locale |
| taxonomies | category: categories、tag: tags |
| markup | Goldmark、Chroma、目錄配置 |
| enableRobotsTXT | 生成 robots.txt |
## Pine params
| 欄位 | 預設值或用途 |
|---|---|
| profile | 個人資訊、logo、頭像、hero、聯絡方式；預設關閉 |
| footer_brand | 自定義頁尾 |
| footer_copyright | 空（選用） — 頁尾版權文字 |
| footer_copyright_url | 空（選用） — 頁尾版權連結 |
| main_sections | [blog, posts] |
| blog_path | blog |
| group_order / article_order | 目錄分組與文章順序 |
| featured_categories / pinned_articles | 首頁專題與置頂列表 |
| pinned_limit / recent_limit | 6 / 6 |
| article_tags / tag_pages / tag_nav | true |
| tag_exclude | []，隱藏指定標籤 |
| color_mode / back_to_top / search_full_text | true |
| projects / friends / resources | 專案、友鏈和資源卡片 |
| comments.enable / guestbook.enable / pageview.enable | false |
| markdown.math / markdown.mermaid | false |
| noindex | false |
完整欄位與結構見 [主題預設 hugo.yaml](https://github.com/dreamay/hugo-theme-pine/blob/main/hugo.yaml)。請在站點配置中合併所需 params，而不是覆蓋主題檔案。
