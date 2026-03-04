# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 常用指令

```bash
npm run dev       # 啟動開發伺服器（預設 http://localhost:5173）
npm run build     # 打包至 dist/
npm run lint      # 執行 ESLint 檢查
npm run preview   # 預覽打包結果
```

> 此專案無測試框架，目前無測試指令。

## 技術棧

- **React 19** + **Vite 7**（純 JSX，無 TypeScript）
- **ESLint 9** flat config：啟用 `react-hooks` 與 `react-refresh` 規則
- 所有樣式集中在 `src/index.css`（`App.css` 僅為空白佔位）

## 元件架構

```
main.jsx          # 入口，掛載 App 至 #root（StrictMode）
└── App.jsx       # 根元件，直接渲染 <Board>
    └── Board.jsx # 核心邏輯：持有 xIsNext、squares 狀態，渲染 9 個 Square
        └── Square.jsx  # 純展示元件，接受 value 與 onSquareClick props
```

- **Game.jsx** 目前為空白佔位檔，預計用於包裝 Board 並實作遊戲外層容器（計分板、標題、重新開始按鈕等）。
- 狀態管理全在 `Board.jsx`，沒有 Context 或外部狀態庫。

## CSS 類別與未實作功能

`index.css` 已定義以下 CSS 類別，但元件尚未實作對應邏輯：

| CSS 類別 | 用途 |
|---|---|
| `.game`, `.game-title` | 外層遊戲容器與標題 |
| `.game-status`, `.game-status.winner` | 回合/勝負狀態文字 |
| `.cell.taken` | 已被佔據的格子（停用 hover） |
| `.cell.winning` | 勝出的三格高亮動畫 |
| `.game-controls`, `.btn-restart` | 重新開始按鈕區塊 |
| `.scoreboard`, `.score-item` | 計分板（X 勝/O 勝/平局） |

新增這些功能時，直接套用上述 CSS 類別即可，無需修改 `index.css`。
