# CPA Study Desk｜Mac 管理題庫、手機測驗版

## 你要使用的方式
- Mac：安裝並開啟 CPA Study Desk，在「題庫管理」新增／編輯題目。
- 手機：開啟 GitHub Pages 網址，在「備份與設定」按「更新手機題庫」，再進入測驗。
- 更新題庫時：Mac 匯出 `published-bank.json`，把它上傳並覆蓋 GitHub repository 根目錄的同名檔案。
- 手機作答紀錄保存在手機本機，不會同步回 Mac。這個版本只發布題目，不同步成績。

## 一、Mac 開始使用
1. 安裝 Node.js LTS：https://nodejs.org/
2. 解壓縮 ZIP，進入 `CPA_Study_Desk_Free_Cross_Device` 資料夾。
3. 開啟「終端機」，輸入 `cd `（最後有一個空格），把解壓縮後的資料夾拖進終端機，再按 Enter。
4. 依序執行：

```bash
npm install
npm start
```

5. 在 App 左側選「題庫管理」→「新增題目」，填入科目、題目、四個選項、正確答案及解析，按儲存。
6. 你也可以按「匯入 JSON」匯入題庫檔；或按「匯出題庫」備份題目。

## 二、建立免費手機網站（只需設定一次）
1. 登入 https://github.com/ ，建立一個新的 Public repository，例如 `cpa-study-desk`。
2. 將 ZIP 裡 `app` 資料夾中的所有檔案及子資料夾，上傳到 repository 的根目錄。不要把 `app` 資料夾整個包在另一層目錄中。
3. 在 GitHub repository 點 `Settings` → `Pages`。
4. `Build and deployment` 選 `Deploy from a branch`；Branch 選 `main`；資料夾選 `/(root)`，按 Save。
5. 等待 Pages 部署完成。網址格式通常是：
   `https://你的GitHub帳號.github.io/cpa-study-desk/`
6. 第一次上線時，repository 根目錄要有 `published-bank.json`。若沒有，請先建立一個文字檔，內容如下，檔名必須完全相同：

```json
{
  "questions": []
}
```

## 三、Mac 新增題目後，發布到手機
1. 在 Mac App 的「題庫管理」新增或修改題目。
2. 按「匯出題庫」，將檔案存成 `published-bank.json`（若系統自動加副檔名，確認最後只有 `.json` 一次）。
3. 開啟 GitHub repository 根目錄，選 `Add file` → `Upload files`。
4. 把剛匯出的 `published-bank.json` 拖進去，讓它覆蓋原本同名檔案，按 `Commit changes`。
5. 等待 GitHub Pages 更新（通常需數十秒至數分鐘；實際時間依部署狀況而定）。

## 四、手機開始測驗
1. iPhone／iPad 用 Safari 開啟 GitHub Pages 網址。
2. 進入「備份與設定」→「從 Mac 更新題庫」→ 按「更新手機題庫」。
3. 看到「更新完成」後，進入「測驗」即可作答。
4. 想像 App 一樣使用：Safari 分享 →「加入主畫面」。之後從主畫面圖示開啟。
5. 第一次更新題庫需要網路。之後網站程式與已載入題庫可依瀏覽器快取狀況離線使用；建議每次更新後先在線開啟一次。

## 重要限制
- GitHub repository 必須設為 Public，因為 GitHub Free 的 Pages 一般使用公開 repository。公開 repository 內的題目任何人都可能看得到；不要放個資或機密資料。
- 手機題庫更新會以發布版本取代手機目前的題目清單；手機的作答紀錄只保留仍存在於新題庫中的題目紀錄。發布前請先確認 Mac 題庫完整。
- 手機作答紀錄、收藏、複習排程存在手機本機，不會回傳 Mac，也不會自動同步其他手機。
- 這不是原生 iOS App，不需要 Apple Developer Program；它是可加入主畫面的 PWA 網頁 App。
- Mac 版本未簽章／公證，首次開啟可能出現 macOS 安全性提示。

## 官方說明
- GitHub Pages：https://docs.github.com/en/pages/getting-started-with-github-pages
- iPhone 加入主畫面：https://support.apple.com/guide/iphone/add-a-website-icon-to-your-home-screen-iph42ab2f3a7/ios
