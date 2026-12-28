## 評論、留言板與閱讀量
預設關閉第三方服務。要使用 Giscus，請自行建立公開評論倉庫、啟用 Discussions，按 [Giscus 官方配置](https://giscus.app/) 獲取對應 ID：

```yaml
params:
  comments:
    enable: true
    repo: yourname/blog-comments
    repo_id: YOUR_REPOSITORY_ID
    category: Announcements
    category_id: YOUR_CATEGORY_ID
  guestbook:
    enable: true
  pageview:
    enable: false
    site_enable: false
```

留言板與文章評論使用不同討論標識：關於頁為固定 `pine-guestbook:about`，文章為 `pine:` 加 Hugo 內容路徑。修改內容路徑時應考慮討論遷移。評論者需要 GitHub 登入，評論內容在自己的 Discussions 倉庫中。不要把 GitHub Token 或密碼寫到站點配置。閱讀量啟用後使用相容不蒜子的第三方介面，並非獨立讀者數；服務失敗顯示暫不可用。

`params.pageview.enable` 控制單篇閱讀量；`params.pageview.site_enable`（1.3.6 新增）控制頁尾全站瀏覽量。兩個設定獨立，預設關閉；啟用後共用真實第三方 PV 計數，每個真實內容頁面只上報一次，按網域分別統計。服務故障時顯示暫不可用，不影響閱讀。
