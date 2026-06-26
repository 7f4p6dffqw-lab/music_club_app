# 🎸 Music Club App

部員管理・バンド管理・活動記録のための部活管理アプリ

## 技術スタック

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Firebase Firestore**
- **Vercel**（デプロイ）

---

## セットアップ

### 1. リポジトリをクローン

```bash
git clone https://github.com/<あなたのユーザー名>/music_club_app.git
cd music_club_app
npm install
```

### 2. Firebase の設定

`.env.local.example` をコピーして `.env.local` を作成し、Firebase の値を入力：

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
```

### 3. 開発サーバー起動

```bash
npm run dev
```

→ http://localhost:3000

---

## Vercel へのデプロイ

1. [vercel.com](https://vercel.com) にアクセスして GitHub 連携
2. `music_club_app` リポジトリをインポート
3. Environment Variables に `.env.local` の3つの値を追加
4. Deploy！

---

## データ構造（Firestore）

### `members`
```
grade: "1" | "2" | "3" | "4" | "5"
class: "1"-"4"（1年）/ "I" "E" "B" "M"（2年以上）
name:  "田中"
```

### `bands`
```
name:    "バンド名"
leader:  "B 田中"   ← formatName済み
members: ["B 田中", "I 佐藤", ...]
```

### `attendances`
```
date:      "2024-06-26"
band:      "バンド名"
leader:    "B 田中"
others:    ["B 田中", "I 佐藤", ...]
entryTime: "15:00"
exitTime:  "17:00"
joinedAt:  Timestamp
```

---

## ディレクトリ構成

```
src/
├── app/
│   ├── page.tsx          # 活動記録
│   ├── history/page.tsx  # 履歴
│   ├── bands/page.tsx    # バンド一覧
│   ├── band/page.tsx     # バンド登録
│   ├── members/page.tsx  # 部員一覧
│   └── member/page.tsx   # 部員登録
├── components/
│   ├── Header.tsx        # ナビゲーション
│   └── ui.tsx            # 共通UIコンポーネント
└── lib/
    ├── firebase.ts       # Firebase初期化
    └── memberUtils.ts    # 部員関連ユーティリティ（単一ソース）
```
