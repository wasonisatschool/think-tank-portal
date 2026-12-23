# 政策研究智庫

研究機構的公開網站與內容後台。前端 React，後端 Express，資料存在 SQLite。

## 啟動

需要 Node.js 22 以上。

```sh
npm install
npm run build
npm run seed          # 選用：匯入標明【範例】的內容
cp .env.example .env   # 要用 AI 才需要填
npm start
```

開啟 http://127.0.0.1:4103 。第一次啟動時，終端機會印出設定碼，到 `/setup` 用它建立管理員。網站沒有預設帳號或密碼。範例內容上線前請在後台刪除。

開發時分別執行 `npm start` 和 `npm run dev`。測試：`npm test`。

## 功能

| 角色 | 可以做的事 |
|---|---|
| 訪客 | 依類型和領域篩選研究、下載 PDF、複製引用、看活動與新聞、報名、搜尋、聯絡 |
| 研究員 | 寫稿、上傳全文 PDF、填寫研究方法與限制、送審 |
| 編輯 | 審稿發布、草稿、送審、排程、版本還原、圖片上傳、預覽、報名名單、來信、網站設定 |
| 管理員 | 編輯的全部功能，加上使用者與操作紀錄 |

## AI

使用 Claude API。設定 `ANTHROPIC_API_KEY`，或用 `ant auth login` 登入後設定 `AI_USE_ANT_PROFILE=1`（ant CLI：https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart）。

- 後台寫作輔助：寫摘要、想標題、校對、改寫易讀版、列出待查證事項。只把標題和內文送出，結果不會自動存檔或發布。
- `AI_MONTHLY_BUDGET_USD` 是每月費用上限，超過就停止呼叫。
- 沒有設定時，AI 功能會直接說明無法使用，不會顯示假內容。

## 上線前要做的事

- 放在 HTTPS 反向代理後面，設定 `NODE_ENV=production`、`HOST` 和 `TRUST_PROXY=1`。
- 定期備份 `data/`（資料庫和上傳檔案）。
- 補上隱私權政策。
- 目前沒有寄信功能。忘記密碼時，由管理員在「使用者」產生一次性密碼連結。
- 在「網站設定」填寫實際的經費來源。

`legacy-cra/` 是舊的原型，只供對照。
