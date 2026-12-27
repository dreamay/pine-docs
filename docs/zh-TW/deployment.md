Pine 生成普通靜態網頁。部署平臺無需執行資料庫；只要託管 Hexo 的構建目錄即可。

## 構建成品

在站點根目錄執行：

```bash
npm ci
npx hexo clean
npx hexo generate
```

最終輸出在 `public/`。確認其中有 `index.html`、`blog/index.html` 和主題資源。

## GitHub Pages

如果使用獨立的原始碼倉庫，建議將生成的 `public/` 同步到可公開訪問的部署倉庫。更簡單的方案是使用 GitHub Actions 的 Pages artifact：

1. 將 Hexo 站點及依賴鎖定檔案推送到 GitHub 倉庫；不要把金鑰寫進配置。
2. 在倉庫設定 → Pages 裡選擇 GitHub Actions 作為部署來源。
3. 新建一個工作流，檢出站點（含所需主題原始碼）、安裝鎖定的依賴、執行 Hexo 構建、上傳 `public/` 作為 Pages artifact、部署。
4. 確認站點 URL 與倉庫部署位置一致，再通過 Pages 提供的地址訪問。

常見 URL 配置（倉庫專案站點）：

```yaml
url: https://YOUR_ACCOUNT.github.io/YOUR_REPO
root: /YOUR_REPO/
```

自定義域名或使用者站點通常使用 `root: /`，URL 改為實際 HTTPS 地址。配置自定義域名時，遵循 [GitHub Pages 官方說明](https://docs.github.com/pages)。

## Vercel / Netlify

這兩個平臺也能部署 Hexo 的靜態產物。可連線自己的原始碼倉庫進行構建，也可直接部署經過驗證的靜態產物。

| 配置項 | 值 |
| --- | --- |
| 安裝 | `npm ci` |
| 構建命令 | `npx hexo clean && npx hexo generate` |
| 輸出目錄 | `public` |
| Node.js | 22 或更高的相容版本 |

確保主題程式碼以及其鎖定依賴已經可用。不要誤把整個原始碼倉庫當成釋出目錄。跨平臺或備用站釋出建議採用同一份經過驗證的靜態產物。

## Sitemap 與搜尋引擎

Pine 會生成站點地圖和 robots 檔案。生產環境確保 `noindex: false`，且 `url` 對應正式域名。訪問 `/sitemap.xml` 檢查地址正確後再提交給搜尋引擎。備用站可以使用規範連結指向主站，以減少重複內容影響。搜尋引擎收錄由其自身決定。

## 安全與回滾

- 將私人維護說明、原稿和金鑰保留在站點發布目錄之外。
- CI 中的部署憑據通過平臺 Secrets 管理，而非前端配置。
- 每次釋出檢查生成檔案、站點連結、評論和移動端表現。
- 構建失敗時先檢查日誌，不要刪除線上可用版本；修復後重新生成部署。
