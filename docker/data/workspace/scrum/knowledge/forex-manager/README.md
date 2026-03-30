# 📊 SMC Academy — Forex Manager

Website quản lý giao dịch ngoại hối + Học Smart Money Concepts

## 🚀 Deploy trên Render

### Cách 1: One-click (Khuyến nghị)
1. Push code lên GitHub
2. Vào [render.com](https://render.com) → New Web Service
3. Connect GitHub repo
4. Build Command: `npm install`
5. Start Command: `node server.js`
6. Deploy! ✅

### Cách 2: render.yaml (Blueprint)
1. Push code lên GitHub (có file render.yaml)
2. Vào Render → New → Blueprint
3. Chọn repo → Apply
4. Tự động deploy ✅

## 🛠️ Chạy local

```bash
npm install
node server.js
# → http://localhost:3000
```

## 📋 Features

- 📊 Dashboard với stats
- 💱 Quản lý giao dịch
- 📓 Trading Journal (SMC)
- 📚 SMC Knowledge Base (với ảnh)
- 🎓 12 bài học SMC có quiz
- 🧠 Tâm lý giao dịch
- 👁️ Watchlist
- ⏰ Kill Zone Timer (giờ VN)
- 🧮 Risk & Pip Calculator
- 📈 Analytics (Equity curve, Calendar)
- 📝 Daily Review
- 🔐 Google Login (Firebase)
- 💾 Export/Import
- 📱 PWA (cài như app)

## 📁 Cấu trúc

```
forex-manager/
├── server.js           ← Backend (Express + SQLite)
├── package.json
├── render.yaml         ← Render config
├── .gitignore
└── public/
    ├── index.html      ← Frontend (2300+ lines)
    ├── manifest.json   ← PWA
    ├── sw.js           ← Service Worker
    └── smc-img/        ← 11 SMC images
```
