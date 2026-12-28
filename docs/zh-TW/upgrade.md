建議先檢視 [GitHub Releases](https://github.com/dreamay/hexo-theme-pine/releases) 和當前分支版本，備份部落格原始碼與自定義配置，然後在本地預覽升級後的站點。

## 通過 Git 更新主題

如果 Pine 安裝在 `themes/pine/`，可以拉取標籤並切換到指定正式版本：

```bash
git -C themes/pine fetch --tags
git -C themes/pine checkout v1.3.7
npm ci --prefix themes/pine
npm ci
npx hexo clean
npx hexo generate
npx hexo server
```

將示例版本號替換為所需已釋出版本。對於把 Pine 作為依賴安裝的站點，應按站點自己的依賴管理方式更新版本，並提交更新後的鎖定檔案。

## 升級檢查清單

1. 對比新預設配置與站點根目錄 `_config.pine.yml`，新增必要的新欄位。
2. 保留文章檔案、圖片、分類、日期、站點 URL 和評論倉庫設定。
3. 檢查三種語言介面、文章目錄、程式碼高亮、標籤、留言及移動端使用體驗。
4. 確認生成站點的連結沒變，再發布靜態成品。
5. 若發現問題，切回已驗證的舊版標籤並重新部署。

## 版本概覽

| 版本 | 主要內容 |
| --- | --- |
| 1.3.7 | 目錄整欄按鈕移至左側目錄區；統一頁尾間距、近期文章卡片順序、標籤同數排序與內建頁面標題。 |
| 1.3.6 | 新增原生選用全站瀏覽量，與文章閱讀量獨立開關、共用一次訪問計數請求，預設關閉。保留其他功能與版面配置。 新增桌面左側分類目錄收起／展開，保留行動端目錄互動。 增加選用專案簡介連結。 |
| 1.3.5 | 同步發行資訊與文件；新增選用頁尾版權文字及連結，預設留空，不強制顯示作者歸屬。其餘功能與版面配置不變。 |
| 1.3.4 | 頂部 Pine 標牌與頁尾 Theme Pine 連結到主題儲存庫，Powered by Hexo 連結至 Hexo 官網；不改變頁面配置 |
| 1.3.3 | 頂部明暗切換按鈕移至 Pine 標牌之後的最右側，窄螢幕導覽可橫向捲動；互動及設定不變 |
| 1.3.2 | 本地全文搜尋、關於頁留言板及明暗切換 |
| 1.3.1 | 回到頂部功能，鍵盤和減少動態效果支援 |
| 1.3.0 | 簡體中文、繁體中文、英文介面 |
| 1.2.x | 標籤彙總頁、詞條詳情、導航與展示最佳化 |
| 1.1.x | 模板、樣式、前端指令碼與 Markdown 支援改進 |
| 1.0.0 | 獨立 Pine 主題正式釋出 |

**當前版本：[1.3.7](https://github.com/dreamay/hexo-theme-pine/releases/tag/v1.3.7)。** 更多內容請檢視正式發行說明。

## 開源與貢獻

Pine 以 MIT 許可證釋出。你可以在保留版權及許可宣告的前提下使用、修改、分發主題程式碼。主題許可不自動覆蓋演示部落格或作者其他專案的獨立內容。

- [原始碼倉庫](https://github.com/dreamay/hexo-theme-pine)
- [問題反饋](https://github.com/dreamay/hexo-theme-pine/issues)
- [釋出記錄](https://github.com/dreamay/hexo-theme-pine/releases)
