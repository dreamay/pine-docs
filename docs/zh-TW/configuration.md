Pine 將站點基本資訊和主題個性化分為兩個配置檔案。推薦始終在站點根目錄覆寫主題配置，升級時避免丟失自己的設定。

## 站點基本資訊

站點根目錄 `_config.yml`：

```yaml
title: 知識筆記
subtitle: 技術與生活
description: 記錄學習與實踐
author: Your Name
language: zh-CN
url: https://example.com
theme: pine
```

頂部的站名使用 `title`。主題會讀取 Hexo 的語言與 URL 設定。

## 首頁個人資訊

`_config.pine.yml` 示例：

```yaml
profile:
  enable: true
  name: Your Name
  avatar: /images/avatar.png
  bio: 記錄長期積累
  tagline: 技術與生活
  logo: /images/logo.svg
  favicon: /images/favicon.png
  hero_image: /images/forest.jpg
  hero_eyebrow: My Notes
  hero_title: 讀書、思考、實踐
  intro: 把經驗整理成可複用的知識。
  hero_status: 持續更新
  contacts:
    - name: GitHub
      url: https://github.com/example
footer_brand: My Notes
```

圖片放在 `source/images/`，或配置可公開訪問的 HTTPS 圖片連結。留空的頭像用 Pine 標誌，留空的主頁標題等使用主題預設的翻譯。個人卡片預設關閉。

## 文章展示與順序

```yaml
group_order: [資料庫, Linux, 生活]
article_order: [mysql-notes, linux-notes]
featured_categories: [資料庫, Linux]
featured_labels:
  資料庫: 技術筆記
pinned_limit: 6
recent_limit: 6
pinned_articles: [mysql-notes]
```

分類、文章和主頁專題優先按所配置的順序；未指定的文章仍保留預設排序。置頂和最近文章上限接受整數 3–6，預設均為 6。置頂採用文章 slug，也支援文章 Front Matter 中的 `pin`。

預設按介面語言對分類名稱排序（簡體中文按拼音），未分類放在最後；組內文章按發布時間倒序。已有 `group_order` 與 `article_order` 可以覆蓋預設順序。

最近更新按發布時間從新到舊展示，包含符合排序的置頂文章；置頂區獨立保留。文章卡片優先顯示填寫的 description，未填寫時回退正文摘要；卡片保持統一尺寸。

## 頁面與導航

| 位置 | 預設頁面 |
| --- | --- |
| 首頁 | `/` |
| 部落格目錄 | `/blog/` |
| 標籤彙總 | `/tags/` |
| 專案 | `/projects/` |
| 歸檔 | `/archive/` |
| 友鏈 | `/links/` |
| 關於 | `/about/` |

標籤選單可以獨立控制。其他主頁面自動生成，無需為每個地址手動建立 Markdown。要自定義關於頁正文，可建立 `source/about/index.md`，內容以 Markdown 編寫。

```yaml
about_title: 關於本站
about_intro: 認識我，認識這個部落格
about_custom_layout: false
legacy_routes: false
noindex: false
```

開啟 `legacy_routes` 會生成舊 `/knowledge/` 相容跳轉。正式站保持 `noindex: false`；測試站可以改為 `true`，但該選項不是訪問許可權控制。

## 專案與友鏈

```yaml
projects_title: 我的作品
projects_intro: 分享自己維護的專案
project_categories: [開源專案]
projects:
  - name: My Tool
    description: 一個簡單的工具
    url: https://github.com/example/tool
    intro_url: /projects/my-tool/
    tags: [JavaScript, 開源]
friends:
  - name: 朋友的部落格
    description: 技術與隨筆
    url: https://example.org/
    icon: https://example.org/favicon.ico
resources:
  - name: Hexo
    description: 靜態部落格框架
    url: https://hexo.io/
```

專案按配置順序展示，友鏈可指定網站圖示；資源獨立展示。主題不會預設展示安裝者無關的專案和聯絡方式。專案專題使用現有分類名稱。

每個專案可選設定 `intro_url`（1.3.6 新增），可指向站點內獨立簡介頁或 HTTP(S) 連結。填寫後在「檢視專案」左側顯示「專案簡介」，不填時保持原專案卡片。

## 完整配置對照

點選 [配置索引](../reference/) 可查全部預設欄位、型別和使用說明。

## 選用頁尾版權

在站點設定中設定 `footer_copyright` 為自己的版權宣告，並可選擇設定 `footer_copyright_url`。預設兩項留空，不強制顯示主題作者歸屬。僅設定文字時顯示為純文字；同時設定網址時可點擊。

```yaml
footer_copyright: "© 2026 Your Name"
footer_copyright_url: "https://example.org/"
```
