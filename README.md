# WorkGroups（勤務グループ一覧）サンプル

## スクリーンショット

ポートフォリオ用に制作したサンプルです。

### 勤務グループ一覧

![勤務グループ一覧](./public/screenshots/workgroups.png)

---

## 使用技術

- Vue 3
- TypeScript
- Pinia
- Tailwind CSS
- Vite

---

## 実装内容

- Vue 3 Composition APIを使用したコンポーネント実装
- TypeScriptによる型定義
- Piniaによる状態管理
- Container / Presentationパターンによる役割分離
- Atomic Designを参考にした共通コンポーネント設計
- 検索フォーム、一覧テーブル、ページネーションの実装

---

## ディレクトリ構成

```
src/
├─ assets/ # 画像などの静的ファイル
├─ components/ # 共通コンポーネント
│ ├─ atoms/
│ ├─ molecules/
│ └─ organisms/
│
├─ domain/ # ドメインごとの型・ロジック
│ └─ workGroups/
│
├─ store/ # Piniaストア
├─ router/ # ルーティング設定
│
└─ pages/
├─ containers/ # データ取得・状態管理
│ └─ WorkGroups.vue
│
└─ presentations/ # 表示専用コンポーネント
└─ WorkGroups.vue


```

## ローカル実行方法

```bash
npm ci
npm run dev
```
