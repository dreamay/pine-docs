以下欄位來自 Pine 公開預設配置，寫入站點根目錄 `_config.pine.yml`。未覆蓋的欄位繼續使用主題預設值。

## 主頁與身份

| 欄位 | 預設 | 用途 |
| --- | --- | --- |
| `profile.enable` | false | 顯示首頁個人卡片 |
| `profile.avatar` | 空 | 頭像 |
| `profile.bio` | 空 | 簡介 |
| `profile.contacts` | [] | name / url 列表，可支援 HTTPS、mailto |
| `profile.logo` | 空 | 頂部站點標誌 |
| `profile.favicon` | 空 | 瀏覽器標籤圖示 |
| `profile.hero_image` | 空 | 首頁背景圖 |
| `profile.name` | 空 | 作者名稱，留空讀取站點 author |
| `profile.tagline` | 空 | 副標題 |
| `profile.hero_eyebrow` | 空 | 主視覺頂部文字 |
| `profile.hero_status` | 空 | 主視覺狀態 |
| `profile.hero_title` | 空 | 主視覺標題 |
| `profile.intro` | 空 | 主視覺及預設關於頁簡介 |
| `footer_brand` | 空 | 頁尾品牌文字 |
| `footer_copyright` | 空（選用） | 頁尾版權文字 |
| `footer_copyright_url` | 空（選用） | 頁尾版權連結 |

## 文章與導航

| 欄位 | 預設 | 用途 |
| --- | --- | --- |
| `group_order` | [] | 指定分類優先順序 |
| `article_order` | [] | 指定 slug 優先順序 |
| `featured_categories` | [] | 首頁推薦分類，預設前四組 |
| `featured_labels` | {} | 首頁專題別名 |
| `pinned_articles` | [] | 置頂 slug 列表 |
| `pinned_limit` | 6 | 置頂數量，範圍 3–6 |
| `recent_limit` | 6 | 最近數量，範圍 3–6 |
| `article_tags` | true | 文章頂部標籤 |
| `tag_pages` | true | 標籤彙總頁與詳情頁 |
| `tag_nav` | true | 頂部標籤導航 |
| `tag_exclude` | [] | 要隱藏的標籤名稱 |
| `back_to_top` | true | 滾動回頂按鈕 |
| `search_full_text` | true | 1.3.2：使用公開文章全文索引 |
| `color_mode` | true | 1.3.2：明暗主題切換 |
| `legacy_routes` | false | 舊 knowledge 路由相容 |
| `noindex` | false | 搜尋引擎索引指令 |

## 專案與獨立頁面

| 欄位 | 預設 | 用途 |
| --- | --- | --- |
| `projects` | [] | 專案列表：name、description、url、tags、intro_url |
| `project_categories` | [] | 專案專題分類 |
| `projects_title` | 空 | 專案頁標題 |
| `projects_intro` | 空 | 專案頁簡介 |
| `friends` | [] | 友鏈列表：name、description、url、icon |
| `resources` | Hexo | 資源列表：name、description、url |
| `about_title` | 空 | 關於頁標題 |
| `about_intro` | 空 | 關於頁簡介 |
| `about_custom_layout` | false | 自定義關於正文是否取消額外卡片包裝 |

## 服務和擴充套件

| 欄位 | 預設 | 用途 |
| --- | --- | --- |
| `comments.enable` | false | 啟用 Giscus 文章評論 |
| `comments.repo` | 空 | 評論倉庫 |
| `comments.repo_id` | 空 | Giscus 倉庫 ID |
| `comments.category` | Announcements | Discussions 分類名稱 |
| `comments.category_id` | 空 | Discussions 分類 ID |
| `pageview.enable` | false | 單篇文章閱讀量（真實第三方 PV） |
| `pageview.site_enable` | false | 全站瀏覽量（1.3.6；頁尾真實 PV） |
| `markdown.footnotes` | true | 腳註 |
| `markdown.math` | true | 數學公式 |
| `markdown.mermaid` | true | Mermaid 圖表 |
| `guestbook.enable` | false | 1.3.2：關於頁留言板（需要已配置且開啟 Giscus） |

標有 1.3.2 的欄位以該版本正式發行說明為準。
