## 構建與靜態成品
```bash
hugo --minify
```

只將生成後的 `public/` 部署到 GitHub Pages、Vercel、Netlify 或其他靜態託管；不要公開配置金鑰、原始文章（如果希望保持原始碼私有）或生成快取。Hugo 可直接運行於 CI，不需要 npm。自定義域名和部署依賴各託管平臺設定。設定正確的 `baseURL`（含子目錄和尾部斜槓），避免連結及 canonical 錯誤。

更新主題時先閱讀釋出說明，在站點中升級主題子模組或 Git checkout 到目標版本；本地預覽驗證後再部署。Hugo 版獨立維護版本；不改變 Hexo 版 Pine 和任何已經使用 Hexo 的部落格。
## GitHub Pages
在 CI 安裝 Hugo（至少 0.158.0，建議固定測試版本），並檢出主題子模組，然後執行 `hugo --minify`。上傳 `public/` 作為 Pages artifact；自定義域名在 Pages 與 DNS 配置。在 Vercel 或 Netlify 選擇 Hugo 或靜態站構建，構建命令 `hugo --minify`、釋出目錄 `public`。無需 npm 或 Hexo。
## 釋出前檢查
確認首頁、文章、導航、分類、標籤、全文搜尋、Sitemap、RSS 與實際 baseURL。建立站點與主題版本備份；如果有歷史站點，另行處理舊 URL 重定向和評論遷移。部署前檢查 `public/` 只包含準備公開的內容。
