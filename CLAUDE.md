# Project: 雪解-Yukige- ホテル予約サイト

> このファイルは `sakuyalabs_portfolio_plan.md`(SakuyaLabs Web Portfolio Project 企画書)のCLAUDE.md雛形を
> 雪解-Yukige-用に埋めたものです。11案件中⑧で、証明する能力軸は「DB・予約・決済・管理画面」。
> 全11案件中もっとも「システム開発」寄りの複雑度で、フロントだけでなくデータ設計・業務フロー理解が
> できることの証明が技術的な見せ場になる。
> 詳細な要件定義・IA・意思決定ログは `docs/planning.md` を参照してください。

## 実装方針（重要）
企画書は実DB（Supabase/PostgreSQL）・実Stripe Test Mode・認証必須の管理画面を要求しているが、
①〜⑦と一貫したlocal-onlyのモック実装で踏襲する方針をユーザーと合意済み（`docs/planning.md`参照）。
ただしRooms/Reservations/Plans/Paymentsのスキーマ設計（型定義＋ER図）と、同一客室・同一日程の
二重予約を防ぐ排他制御ロジックは、モックデータ上でも本物として正しく実装する。

## クライアント概要
- 業種：温泉旅館「雪解-Yukige-」（客室数8室、高単価・一棟貸しに近いラグジュアリー路線）
- ターゲットペルソナ：記念日利用の40代夫婦。空室状況と料金をリアルタイムで比較検討したい。
- ゴール（CV地点）：予約確定

## サイト構成（フロント）
- `/`：TOPページ（世界観訴求＋簡易空室検索）
- `/rooms`：客室紹介一覧
- `/rooms/[slug]`：客室詳細（SSG）
- `/experience`：温泉・食事
- `/reserve`：予約（カレンダー→客室選択→プラン選択→決済のフロー）
- `/reserve/complete`：予約完了
- `/access`：アクセス
- `/faq`：FAQ

## サイト構成（管理画面、`/admin`配下）
- `/admin/login`：モック認証ログイン
- `/admin`：ダッシュボード（Recharts）
- `/admin/reservations`：予約一覧・ステータス管理
- `/admin/rooms`：客室ごとの料金・在庫設定

## デザインルール
- カラー（`src/app/globals.css` の `@theme` に定義）：
  - Primary（墨に近い深い藍）: `--color-ink: #12141C`
  - カード背景: `--color-ink-800: #1C1F2B`
  - Paper（本文・見出し用）: `--color-paper: #F4F1E8`（ink上でコントラスト比16.27）
  - Mist（控えめな本文・ラベル用）: `--color-mist: #9D988B`（ink上6.39、ink-800上5.70）
  - Accent 1（琥珀、装飾・テキスト両用）: `--color-amber: #C98A3D`（ink上6.29、ink-800上5.61）
  - Accent 2（藍、装飾専用）: `--color-indigo: #5B7BA0`
    - テキスト用: `--color-indigo-soft: #7B98BD`（ink上6.19、ink-800上5.52）
  - 新しく追加する色トークンは、追加した時点でコントラスト比を計算する
    （⑥Nolan Phase 5の反省点：SakuyaLabs External Intelligence `LES-003`）
- フォント（`next/font/google`）：
  - 見出し：Zen Old Mincho（和文明朝体。旅館らしい品格。⑦TOKIのShippori Minchoとは別の書体）
  - 本文：Noto Sans JP
- 余白の基準：8pxグリッド／セクション間 96px
- ボタン：角丸は控えめ（4px程度）。琥珀色の細い罫線で高級感を出す
- **見出し（h1〜h6）の末尾に句読点（。等）を付けない**（sakuyalabs_web_portfolio_project全案件共通ルール）

## 技術スタック
- Next.js 16 (App Router) / TypeScript / Tailwind CSS v4（CSS-first設定）
- Rooms / Reservations / Plans / Paymentsの型定義を設計し、`docs/schema.md`にMermaid ER図として明示する
- 予約状態管理：Zustand（`persist`でlocalStorage永続化。⑦TOKIのカートと同じ設計方針）。
  同一客室・同一日程の二重予約防止チェックを予約確定時に実装する
- カレンダーはライブラリを使わず日付計算を素手で実装する
- 決済：Stripe実APIは呼ばず、テストモードを想定した実装フローをクライアント側のみで再現する
  （⑦TOKI `/checkout` と同じ設計方針）
- 管理画面：`/admin`配下にモック認証を実装（⑦TOKIのマイページと同じモックログインパターン）。
  ダッシュボードはRecharts（本案件で新規導入）でグラフ表示する
- フォーム：React Hook Form + Zod
- ビジュアル素材：写真は使用せず、CSS/SVGによる抽象ビジュアル（雪片・湯気の輪郭線、山並みの
  シルエット等）で世界観を表現する（①〜⑦と共通方針）

## 実装時の絶対ルール
- コンポーネントは Atomic に分割し、1ファイル1責務
- 写真を使う場合は必ず `next/image`（今回は未使用の想定）
- アクセシビリティ：全インタラクティブ要素にフォーカスリング、`prefers-reduced-motion` 対応必須
- `<dl>` を使う場合は dt/dd を div でラップしない（Fragmentでグループ化。①NAGI Phase 5の反省点）
- SVGフィルター（feTurbulence等）は使う場合、小タイル化して `<pattern>` で敷き詰める（①NAGI Phase 5の反省点）
- 複数列グリッドは `grid-cols-1` ベースで `sm:`/`lg:` を使い拡張する（④はる法律事務所Phase 5の反省点）
- 新しく追加する色トークンは、追加した時点でコントラスト比を計算する（⑥Nolan Phase 5の反省点）
- 企画書の「技術ポイント」は実装完了時に一つずつ照合するチェックリストとして扱う
  （⑦TOKI Phase 5の反省点：クーポン機能の実装漏れ。SakuyaLabs External Intelligence `LES-004`）
- 各ページに `<h1>` を最初から正しく設定する
- レスポンシブは 375 / 768 / 1440 の3ブレークポイントで確認
- Lighthouse スコア：Performance 90+ / Accessibility 95+ を最低ライン
- 実装はページ・セクション単位で進め、1つ完成するごとにブラウザで確認してから次に進む
- サイト内（フッター等）に `Concept Project by SakuyaLabs` を必ず明示する
- 予約フロー・予約完了ページに「デモ予約であり実際の課金・宿泊は発生しない」旨を明示する
- Lighthouse計測は最初から`--throttling-method=provided`（実測ベース）を使う
  （SakuyaLabs External Intelligence `PAT-004`）

## 参照
- 企画書全体：`../sakuyalabs_portfolio_plan.md`
- ①〜⑦の実装（テンプレートの参照元）：`../01 美容院/`, `../02 飲食店/`, `../03 ジム/`, `../04 士業/`,
  `../05 小規模法人/`, `../06 採用サイト/`, `../07 ECサイト/`
- Next.js 16 固有の破壊的変更に関する注意：`@AGENTS.md`

@AGENTS.md
