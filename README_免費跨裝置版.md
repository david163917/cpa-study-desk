# CPA Study Desk — 免費跨裝置版

本專案保留 Mac Electron 桌面版，並提供可安裝於 iPad／iPhone 主畫面的 PWA 網頁版。
目前採「本機優先」設計：核心測驗功能離線可用；不同裝置之間尚未自動同步。

## 重要：免費方案的實際限制

- 不需要購買 Apple Developer Program。
- 不需要 CloudKit、Supabase 或其他付費雲端資料庫。
- Mac 可在本機執行 Electron 專案。
- iPad／iPhone 可透過免費靜態網站代管（例如 GitHub Pages）發布 PWA，並從 Safari「加入主畫面」。
- **目前沒有跨裝置自動同步**：每台裝置各自保存資料。可使用「完整備份」匯出，再在另一裝置還原。
- iOS/iPadOS 的 PWA 安裝需要 HTTPS 網址；ZIP 本身不是可直接安裝的 iOS App，也不會自動產生公開網址。
- CloudKit 正式整合需先確認 Apple 開發者帳號的 CloudKit 能力與容器設定；此版本沒有宣稱已啟用 iCloud 同步。

## A. Mac 啟動

先安裝 Node.js LTS（若尚未安裝），再於終端機進入本專案資料夾：

```bash
npm install
npm start
```

也可以在 Finder 對 `啟動Mac.command` 按右鍵選「打開」。若 macOS 阻擋，先用文字編輯器檢查腳本，再由終端機執行：

```bash
bash "./啟動Mac.command"
```

建立未簽章的 macOS 安裝包：

```bash
npm run dist:mac
```

產物會放在 `dist/`。未簽章版本可能顯示 Gatekeeper 警告；這不等於已通過 Apple 公證。

## B. iPad／iPhone 免費發布（GitHub Pages）

這一步需要你自己的免費 GitHub 帳號。此 ZIP 無法替你建立帳號或代替你把網站發布到網際網路。

1. 登入 https://github.com/ ，建立一個新的 **Public** repository，例如 `cpa-study-desk`。
2. 將本專案 `app/` 資料夾內的**所有檔案及子資料夾**上傳到 repository 根目錄（不要只上傳 ZIP）。
3. 在 repository 開啟 **Settings → Pages**。
4. 在 **Build and deployment** 選 `Deploy from a branch`。
5. Branch 選 `main`、資料夾選 `/(root)`，按 Save。
6. 等待 GitHub Pages 部署完成。網址通常是 `https://你的GitHub帳號.github.io/cpa-study-desk/`。
7. 在 iPhone／iPad 用 Safari 開啟該 HTTPS 網址。
8. 點「分享」→「加入主畫面」。若出現「以網頁 App 開啟」，請啟用。

如 repository 名稱不是 `cpa-study-desk`，網址中的路徑也要改成實際 repository 名稱。

## C. 離線使用

1. 第一次需在有網路時開啟 PWA，讓 Service Worker 快取程式外殼。
2. 在 iPhone／iPad 將網站加入主畫面後，再開啟一次。
3. 題庫資料會儲存在該裝置的瀏覽器 IndexedDB。
4. 每台裝置第一次使用都要自行匯入題庫。
5. 請定期使用「備份與設定 → 匯出完整備份」。

## D. 裝置間搬移資料

目前免費版本不含自動雲端同步。暫時流程：
- 舊裝置：設定 → 匯出完整備份。
- 新裝置：設定 → 還原備份 → 選取 JSON 備份檔。

注意：完整備份還原會覆蓋目前裝置的資料，還原前先另行備份。

## E. 目前功能狀態

| 功能 | 狀態 |
|---|---|
| Mac Electron 桌面版 | 專案提供 |
| iPad／iPhone PWA | 可部署 |
| 黑底簡約響應式介面 | 已建立 |
| 題庫管理／匯入匯出 | 已建立 |
| 測驗／模擬考 | 已建立 |
| 錯題／收藏／複習 | 已建立 |
| 學習統計 | 已建立 |
| 本機離線資料 | 已建立 |
| 跨裝置自動同步 | 尚未實作 |
| CloudKit/iCloud | 尚未整合 |
| Apple 簽章與公證 | 尚未完成 |

## F. 技術注意事項

- Mac Electron 與 PWA 目前使用不同本機儲存位置，資料不會自動互通。
- PWA 必須透過 HTTPS 或 localhost 才能可靠使用 Service Worker。
- 不要把任何私人 API Token、密碼或帳號憑證放進公開 repository。
- GitHub Pages 是靜態網站代管，不提供私人資料庫或登入同步服務。
