Pine 使用可選的 [Giscus](https://giscus.app/) 評論。評論資料由 GitHub Discussions 持久化，而不是寫入靜態 Markdown。訪客需要登入 GitHub 才能留言。

## 建立評論倉庫

1. 建立一個用於公開討論的 GitHub 倉庫，不建議用私人部落格原稿倉庫。
2. 在倉庫設定裡啟用 Discussions。
3. 在該公開倉庫授權安裝 [Giscus GitHub App](https://github.com/apps/giscus)。
4. 開啟 [giscus.app](https://giscus.app/)，根據頁面引導選擇倉庫和討論分類，獲取對應的倉庫 ID 和分類 ID。
5. 將這些值填入站點根目錄的 `_config.pine.yml`。

## 配置文章評論

以下僅是欄位佔位符，請替換成自己的資訊；不要貼上 GitHub 訪問令牌或密碼。

```yaml
comments:
  enable: true
  repo: YOUR_ACCOUNT/YOUR_PUBLIC_DISCUSSIONS_REPO
  repo_id: YOUR_REPO_ID
  category: Announcements
  category_id: YOUR_CATEGORY_ID
```

主題以文章 slug 匹配專屬討論，因此文章地址或託管域名變化時，只要 slug 和倉庫配置保持一致，即可保留原評論。首次評論可能會由 Giscus 自動建立對應的 Discussion。

如果評論介面沒有出現，檢查配置欄位、Discussion 是否開啟、Giscus App 倉庫許可權及當前瀏覽器網路訪問。

## 關於頁留言板

Pine 1.3.2 增加關於頁留言板，位於介紹正文下方，與文章評論獨立。它複用前面的 Giscus 配置，預設關閉，通過如下開關啟用：

```yaml
guestbook:
  enable: true
```

留言板使用固定的獨立討論標識 `pine-guestbook:about`，同一留言板可以在主站和備用站共享討論。訪客仍需登入 GitHub。啟用留言板並不意味著已有文章評論會發生改變。

## 管理與隱私

評論是公開討論，訪客應避免發表密碼、郵箱驗證碼和私人資訊。管理員可在評論倉庫的 Discussions 裡處理垃圾留言。Giscus 不需要將站主的 OAuth 金鑰、GitHub Token 或密碼寫入主題配置。

若站點無需評論，設定：

```yaml
comments:
  enable: false
```

關閉評論不會刪除 GitHub 已存在的討論。
