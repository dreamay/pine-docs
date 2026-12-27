## 為什麼無法構建？
Hugo 版本應至少 0.158.0，測試標準版為 0.173.1。確認根配置 `theme: hugo-theme-pine` 與主題目錄同名；子模組缺失時執行 `git submodule update --init --recursive`。
## 能直接安裝 Hexo 的主題嗎？
不能。兩版 Pine 有相似視覺和功能，但生成器、模板、配置、文章路徑、評論標識彼此獨立。Hugo 不需要 npm。遷移請先建立新站點並驗證內容、URL 和評論。
## 為什麼部落格、關於或專案頁面是 404？
確認保留 exampleSite 中的頁面 scaffold 與 layout 欄位，預設文章路徑為 content/blog；如果使用 content/posts，將 params.blog_path 改成 posts 並提供對應入口。
## 為什麼搜不到文章？
檢查是否是草稿或設了 search: false、noindex: true、hidden: true。確認 pine-search.json 能訪問、search_full_text 已啟用。排除搜尋並不能讓已經發布的網頁私有。
## 評論為什麼不出現？
啟用 comments 後填入公開 Giscus 討論倉庫和匹配 ID；留言板還須啟用 guestbook。沒有正確配置時不會顯示真實評論元件。
## 子路徑或域名為什麼不對？
修正 baseURL，包括子目錄及末尾斜槓，重新生成並部署全部 public/。不要混用 Hexo 的 root 配置。
