# 午夜校園

夜晚學校走廊的密室逃脫遊戲。純網頁，不需要伺服器，也不收集任何資料；進度只存在玩家的裝置上。

## 檔案

- `index.html`：網頁本體
- `style.css`：外觀
- `engine.js`：遊戲引擎（對話、轉身、拖曳、筆記本、黑狗提示、存檔）
- `rooms/midnight.js`：《午夜的國文教室》的故事、畫面和謎題；角色名字在檔案最上面的 `names`
- `assets/`：三位老師的 Q 版圖
- `rooms/list.js`：走廊上有哪些教室
- `manifest.webmanifest`、`sw.js`、`icon-*.png`：讓遊戲可以加到主畫面

## 新增教室

1. 在 `rooms` 放一份新的教室檔案（可參考 `midnight.js`）。
2. 在 `index.html` 的 `rooms/midnight.js` 下面加一行 `<script src="rooms/新檔名.js"></script>`。
3. 在 `rooms/list.js` 填上 `id`、`sub`（門牌）和 `name`。
