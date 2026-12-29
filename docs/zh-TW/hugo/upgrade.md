## 獨立版本
Hugo Pine 1.3.4 是與 Hexo Pine 1.3.4 對齊的獨立 Hugo 首版；兩者獨立維護，已有 Hexo 站點不受影響。檢視 [Hugo 版本釋出](https://github.com/dreamay/hugo-theme-pine/releases)。
當前版本：[1.3.10](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.10)。標籤按名稱排序；文章中繼資訊與標籤分行；RSS 移至頁尾右側並留出間距；修復程式碼醒目提示與中繼資訊的樣式衝突並重新整理 CSS 快取。
上一版本：[1.3.9](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.9)。全站頂欄搜尋、行動導航與獨立文章目錄、首頁卡片與最近更新最佳化、RSS 訂閱、閱讀時間及真實更新時間、圖片與程式碼閱讀體驗、瀏覽量逾時回退及分類排序。
前一版本：[1.3.8](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.8)。完整頁尾涵蓋部落格概覽、標籤（含詳情）與歸檔，保留選用全站瀏覽量；頁尾依目錄展開或收合後的內容寬度自動換行。
更早版本：[1.3.7](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.7)。目錄整欄按鈕移至左側目錄區；統一頁尾間距、近期文章卡片順序、標籤同數排序與內建頁面標題。
更早版本：[1.3.6](https://github.com/dreamay/hugo-theme-pine/releases/tag/v1.3.6)。新增原生選用全站瀏覽量，與文章閱讀量獨立開關、共用一次訪問計數請求，預設關閉。保留其他功能與版面配置。新增桌面左側分類目錄收起／展開，保留行動端目錄互動。 增加選用專案簡介連結。

## 升級步驟
備份網站配置及 Markdown，閱讀目標版本說明。若以 Git 子模組安裝，在主題目錄拉取並切換到明確釋出的版本，然後提交站點的子模組指標。例如在目標版本釋出後執行：
```bash
git -C themes/hugo-theme-pine fetch --tags
git -C themes/hugo-theme-pine checkout v1.3.10
hugo server
hugo --minify
```
不要將舊 Hexo 的 `_config.pine.yml` 直接作為 Hugo 配置使用。將需要的引數合併到站點根 `hugo.yaml` 的 `params`，保留自己的文章、站點地址及評論設定。驗證後部署 public；回退時切換到此前主題版本並重建。
