# Chúc Mừng 8/3 – VIB Vietnam International Bank

Website chúc mừng Ngày Quốc tế Phụ nữ 8/3 dành cho VIB – Vietnam International Bank.

## Tech Stack

- **React 18** + **Vite 5**
- **Firebase Firestore** (lưu lời chúc)
- **GitHub Actions** + **GitHub Pages** (CI/CD)

## Cấu trúc dự án

```
src/
├── components/       # 12 React components
├── hooks/            # useCountdown, useDarkMode, useToast
├── data/quotes.js    # Data 14 lời chúc + gallery
└── firebase.js       # Firebase config
```

## Chạy local

```bash
npm install
npm run dev
```

## Deploy lên GitHub Pages

1. Tạo Repository Secrets trong GitHub (Settings → Secrets → Actions):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

2. Vào **Settings → Pages** → Source = **GitHub Actions**

3. Push code lên nhánh `main` → GitHub Actions tự động build & deploy

## URL website

```
https://YOUR_USERNAME.github.io/chuc-mung-8-3/
```
