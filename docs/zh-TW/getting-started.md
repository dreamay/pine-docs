> 推薦環境：Node.js 22+、Git、Hexo 8.x。Pine 是獨立開源的 Hexo 主題，使用 Markdown 編寫內容，生成純靜態網頁。

## 1. 建立 Hexo 站點

如果已有 Hexo 部落格，直接跳到第二步。新建站點可以使用 Hexo CLI：

```bash
npm install -g hexo-cli
hexo init my-blog
cd my-blog
npm install
```

## 2. 安裝 Pine

在 Hexo 站點根目錄執行：

```bash
git clone https://github.com/dreamay/hexo-theme-pine.git themes/pine
npm ci --prefix themes/pine
npm install hexo-renderer-ejs
```

如需固定版本，可在克隆之後先執行 `git -C themes/pine checkout v1.3.10`，再安裝依賴。正式版本請以 [GitHub Releases](https://github.com/dreamay/hexo-theme-pine/releases) 為準。

## 3. 啟用主題

修改站點根目錄的 `_config.yml`，不是主題目錄裡的檔案：

```yaml
title: 我的部落格
author: Your Name
language: zh-CN
url: https://example.com
theme: pine
```

如果在 GitHub Pages 的倉庫子路徑部署，站點 URL 應填完整的專案路徑，且 `root` 設成實際子路徑。詳見[部署指南](../deployment/)。

複製 Pine 的預設配置到站點根目錄，儲存為 `_config.pine.yml`，以後在這裡進行個性化配置：

```bash
cp themes/pine/_config.yml _config.pine.yml
```

## 4. 建立第一篇文章

```bash
npx hexo new "Hello Pine"
```

編輯 `source/_posts/` 下的新 Markdown，填寫標題、日期、分類、標籤和正文。更多欄位請看[文章寫作](../writing/)。

## 5. 本地預覽

```bash
npx hexo clean
npx hexo generate
npx hexo server
```

開啟終端給出的本地地址（通常為 http://localhost:4000），驗證首頁、部落格目錄和文章頁面。部署時只需要上傳 `public/` 內的構建成品。

## 接下來

- [個性化配置](../configuration/)：更改站名、頭像、首頁卡片和導航內容。
- [公開評論與留言](../community/)：接入 Giscus 或關閉第三方服務。
- [釋出部落格](../deployment/)：GitHub Pages、Vercel、Netlify 均可承載靜態檔案。
