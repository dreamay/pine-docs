## 啟動後仍看到舊主題？

確認站點根目錄 `_config.yml` 裡為 `theme: pine`，主題位於 `themes/pine`，已安裝 EJS 渲染器。然後執行 `npx hexo clean && npx hexo generate`。

## 修改配置後為什麼沒有變化？

站點配置是根目錄 `_config.yml`；主題配置推薦放在根目錄 `_config.pine.yml`。請檢查 YAML 縮排、欄位名和當前部署是否為新生成版本。

## 文章在側邊欄找不到？

確認檔案位於 `source/_posts/`、Front Matter 合法、文章已釋出且不是草稿。檢查是否將原檔案錯誤放到了主題目錄。

## 分類和標籤有什麼區別？

分類主要用於文章樹分組，每篇文章可以根據主題邏輯使用第一項分類；多個標籤可以跨分類關聯文章。標籤頁面顯示不等於修改文章分類。檢查 `tag_pages`、`tag_nav`、`article_tags` 和 `tag_exclude`。

## 搜尋功能需要 API 金鑰嗎？

現有 Pine 1.3.1 的標題搜尋在瀏覽器執行。1.3.2 的本地全文搜尋無需另建伺服器或輸入 API 金鑰。若索引不可用會回退到標題過濾。要停用全文搜尋，設定 `search_full_text: false`。

## 為什麼不能匿名留言？

當前評論服務為 Giscus，其身份認證依賴 GitHub。訪客需要 GitHub 賬號登入。檢查服務可訪問性與討論倉庫設定。Pine 本身不儲存賬號密碼。

## 為什麼閱讀量顯示暫不可用？

閱讀量依賴第三方計數介面，網路錯誤或服務臨時不可用時會顯示提示。文章正常閱讀不受影響。無需統計時，將 `pageview.enable` 和 `pageview.site_enable` 都設定為 `false`。

## 部署後樣式或圖片 404？

核對站點 `url`、`root` 和實際託管路徑。GitHub Pages 的倉庫專案站點一般不是域名根目錄。還要確認 `public/` 中包含相關資源，部署過程中沒有漏傳。

## 更換主題會丟失文章嗎？

Pine 不要求把原始文章放進主題倉庫。正常升級只替換主題程式碼和依賴，Markdown 原稿仍由站點管理。請在升級前備份並檢查自定義配置與已有連結。

## 如何提交反饋？

前往 [GitHub Issues](https://github.com/dreamay/hexo-theme-pine/issues)，提供 Pine 和 Hexo 版本、Node.js 版本、復現步驟、預期表現及必要錯誤資訊。發出截圖或日誌前請檢查是否包含金鑰、私人郵件地址和會話資訊。
