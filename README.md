
# Ivy Portfolio Starter

一個類似「Wall of Portfolios」風格的極簡作品集，支援分類篩選、RWD、可及性、Netlify 表單與 SEO 代碼。

## 如何上線

### GitHub Pages
1. 建立新 Repository（建議命名 `ivy-portfolio`）。
2. 上傳本資料夾所有檔案至 `main` 分支。
3. 到 **Settings → Pages**，Source 選 `Deploy from a branch`，Branch 選 `main` / `/root`。
4. 約數十秒後會得到網址，例如 `https://<username>.github.io/ivy-portfolio/`。

### Netlify
1. 登入 Netlify → New site from Git → 連結你的 GitHub Repo。
2. Build 設定：因為是純靜態，**Build command 空白**，**Publish directory** 設為 `.`。
3. 部署完成即可使用 Netlify 表單（`#contact` 區塊）。

## 編輯你的作品
- 打開 `projects.json`，每個作品一個物件：
  - `title` 標題、`role` 你的角色、`year` 年份、`tags` 標籤（對應篩選按鈕）、
  - `cover` 封面圖網址（可放 Flickr 連結的縮圖）、
  - `link`（外部連結）或 `caseStudy`（站內的案例頁）。
- 若要新增更多案例頁，複製 `case-study.html`，改內容與錨點。

## 小技巧
- 封面圖比例建議 16:10（1200×750px）。
- favicon 可換成你的 Logo（`favicon.svg`）。
- 需要深/淺色切換可在 CSS 中增加 `.light` 變數組合。
