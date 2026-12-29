Pine 的文章由 Hexo 管理，不需要資料庫。原始檔保留在 `source/_posts/` 中，渲染後的文章地址為 `/blog/<slug>/`。

## 建立和組織文章

```markdown
---
title: MySQL 使用筆記
date: 2026-01-01 10:00:00
categories:
  - 資料庫
tags:
  - MySQL
  - SQL
pin: false
---

## 準備工作

這裡開始寫正文……

<!-- more -->

下面是更完整的介紹。
```

標題、日期、分類和標籤使用 Hexo 的 Front Matter。建議保持檔名及 slug 穩定，避免已有連結發生變化。Pine 的分類目錄以文章第一項分類為主。

## 分類、標籤與置頂

```yaml
# _config.pine.yml
article_tags: true
tag_pages: true
tag_nav: true
tag_exclude: [imported]
pinned_limit: 6
pinned_articles: [mysql-notes]
```

- 分類用於構建側邊欄文章組與部落格目錄。
- 標籤用於橫跨分類關聯相似文章，可同時填寫多個。
- `tag_nav: false` 僅隱藏頂部標籤選單；`tag_pages: false` 關閉標籤詳情及彙總；`article_tags: false` 隱藏文章標籤。
- 置頂既可在主題配置中按 slug 定序，也可在單篇文章的 Front Matter 中用 `pin: true` 或正數設定優先順序。顯式列表優先，其他置頂按數值排序。

預設按介面語言對分類名稱排序（簡體中文按拼音），未分類放在最後；組內文章按發布時間倒序。已有 `group_order` 與 `article_order` 可以覆蓋預設順序。

寫作時可新增 `description` 作為首頁文章卡片的摘要，並用 `updated` 明確記錄文章更新時間。只有與 `date` 不同時才顯示更新時間；閱讀時長由原始 Markdown 估算。

## Markdown 與程式碼

Pine 配合 Hexo 的預設 Marked 渲染器，支援常規 Markdown、GFM 表格、任務列表、程式碼塊和圖片。章節目錄從渲染後的標題自動提取。

````markdown
## SQL 示例

```sql
SELECT id, name FROM users ORDER BY id;
```

| 欄位 | 型別 |
|:--|:--|
| id | INT |
| name | VARCHAR |

- [x] 已完成
- [ ] 待補充
````

程式碼塊提供複製，較窄螢幕中的表格可橫向滾動。

## 數學、腳註和流程圖

主題預設開啟三項擴充套件，可按需要單獨關閉：

```yaml
markdown:
  footnotes: true
  math: true
  mermaid: true
```

````markdown
這是一段文字。[^1]

[^1]: 腳註示例。

行內公式：$E=mc^2$

```mermaid
graph TD
  A[開始] --> B[讀取資料]
  B --> C[完成]
```
````

公式、圖表相關資源僅在使用對應語法的頁面生成，圖表渲染失敗時保留原始碼。其他非標準 Markdown 外掛語法請按對應外掛說明配置。

## 圖片與圖集

把公開圖片放入站點 `source/images/`，通過 Markdown 引用路徑。若站點部署於子路徑，請檢查圖片的實際生成 URL。

```markdown
![說明](/images/example.png)
```

也支援文章 Front Matter 的 `photos` 圖集：

```yaml
photos:
  - /images/photo01.jpg
  - https://example.org/photo02.jpg
```

靜態頁面上的圖片對訪客公開，不要把私人原圖或憑據放進站點資源目錄。
