# 線性代數練習平台

<div align="center">

📐 **專為 Computer Science 學生設計的線性代數學習應用**

結合理論學習、實作練習與 AI 輔助的完整學習體驗

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748)](https://www.prisma.io/)
[![Gemini AI](https://img.shields.io/badge/Gemini-AI-purple)](https://ai.google.dev/)

</div>

## ✨ 功能特色

- 📚 **5 個完整模組**：涵蓋 15 週的 CS 導向線性代數課程
- 🧪 **5 個實作練習**：從 NumPy 基礎到 SVD 圖像壓縮
- 🤖 **AI 智能輔助**：
  - 概念即時解釋
  - 練習題漸進式提示
  - 代碼自動審查與評分
- 📊 **學習進度追蹤**：記錄每週學習與實驗提交
- 🎨 **現代化 UI**：深色主題、玻璃擬態效果、流暢動畫

## 🎯 課程模組

### 模組一：線性方程組與矩陣運算基礎
理解 Ax=b 的本質，以及電腦如何透過矩陣分解高效解題
- **實驗**：NumPy 暖身、圖像處理

### 模組二：向量空間與子空間
理解資料的「維度」與「相依性」

### 模組三：正交性、投影與最小平方法
機器學習與電腦圖學的核心基礎
- **實驗**：最小平方法（房價預測）

### 模組四：特徵值與特徵向量
理解矩陣的「動態」行為
- **實驗**：PageRank 演算法

### 模組五：現代線性代數—SVD 與資料科學
現代 AI 與 Data Science 最強大的工具
- **實驗**：SVD 圖像壓縮

## 🚀 快速開始

### 前置要求

- Node.js 18+ 
- npm 或 yarn
- Gemini API Key（[免費申請](https://aistudio.google.com/apikey)）

### 安裝步驟

1. **Clone 專案**
```bash
git clone <repository-url>
cd linear-algebra-practice
```

2. **安裝依賴**
```bash
npm install
```

3. **設定環境變數**
```bash
cp .env.example .env.local
# 編輯 .env.local，填入你的 Gemini API Key
```

4. **初始化資料庫**
```bash
npx prisma generate
npx prisma db push
```

5. **啟動開發伺服器**
```bash
npm run dev
```

6. **開啟瀏覽器**
```
http://localhost:3000
```

## 🛠️ 技術架構

- **前端框架**：Next.js 15 (App Router)
- **語言**：TypeScript
- **樣式**：Vanilla CSS（設計系統）
- **資料庫**：Prisma + SQLite
- **AI 整合**：Google Gemini API (gemini-2.0-flash-exp)
- **字體**：Inter, JetBrains Mono

## 📂 專案結構

```
linear-algebra-practice/
├── src/
│   ├── app/                    # Next.js App Router 頁面
│   │   ├── api/               # API 路由
│   │   │   ├── ai/           # AI 功能
│   │   │   └── labs/         # 實驗提交
│   │   ├── modules/          # 課程模組頁面
│   │   ├── labs/             # 實驗練習頁面
│   │   └── layout.tsx        # 全局佈局
│   ├── components/            # React 組件
│   ├── data/                  # 課程與實驗數據
│   ├── lib/                   # 工具函數
│   │   ├── prisma.ts         # Prisma 客戶端
│   │   └── gemini.ts         # Gemini AI 整合
│   └── app/globals.css       # 全局樣式
├── prisma/
│   └── schema.prisma         # 資料庫 Schema
└── package.json
```

## 🤖 AI 功能使用

### 概念解釋
在每週學習頁面，點擊「🤖 AI 解釋」按鈕，即可獲得 AI 對該概念的詳細說明。

### 練習提示
在實驗頁面，卡住時可點擊「💡 獲取提示」，AI 會給予漸進式的引導（不直接給答案）。

### 代碼審查
提交實驗代碼後，AI 會自動審查並給出：
- 正確性評估
- 代碼品質建議
- 改進方向
- 評分（0-100分）

## 📝 開發命令

```bash
# 開發模式
npm run dev

# 建置生產版本
npm run build

# 啟動生產伺服器
npm start

# 程式碼檢查
npm run lint

# Prisma 操作
npx prisma studio    # 開啟資料庫管理界面
npx prisma generate  # 生成 Prisma Client
npx prisma db push   # 推送 Schema 到資料庫
```

## 🎓 學習路徑建議

1. **循序漸進**：按照模組順序學習（模組一 → 模組五）
2. **理論與實作結合**：每個模組學完後立即完成對應的實驗
3. **善用 AI**：遇到困難時先嘗試思考，再使用 AI 提示
4. **追蹤進度**：定期檢視學習進度，保持學習節奏

## 📊 未來規劃

- [ ] 用戶認證系統
- [ ] 詳細的學習進度儀表板
- [ ] 互動式矩陣視覺化組件
- [ ] 成就系統與徽章
- [ ] 社群討論功能
- [ ] 更多實作練習

## 📄 授權

MIT License

## 🙏 致謝

- 課程大綱參考：Gilbert Strang《Introduction to Linear Algebra》
- AI 技術支援：Google Gemini
- UI 設計靈感：現代化 Web 應用最佳實踐

---

<div align="center">

**開始你的線性代數學習之旅！** 🚀

Made with ❤️ for CS Students

</div>
