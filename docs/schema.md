# データスキーマ設計（Rooms / Plans / Reservations / Payments）

企画書⑧の技術ポイント「Supabase/PostgreSQL等の実DBを用いてRooms / Reservations / Plans /
Paymentsを設計・実装し、テーブル設計図をポートフォリオ上に掲載」に対応するドキュメント。
`docs/planning.md`に記載の通り、実DB接続はせずモックデータ層（`src/lib/`配下の型定義＋
データ取得関数）として実装するが、スキーマ設計自体は実際にSupabase/PostgreSQLへ移行する
ことを想定した形で設計している。

## ER図

```mermaid
erDiagram
    ROOMS ||--o{ RESERVATIONS : "予約される"
    PLANS ||--o{ RESERVATIONS : "選択される"
    RESERVATIONS ||--|| PAYMENTS : "紐づく"

    ROOMS {
        uuid id PK
        text slug UK
        text name
        int capacity "定員"
        int base_price "基本料金(円/泊)"
        text description
        text[] amenities "設備"
        int total_units "客室数(同タイプの部屋数)"
    }

    PLANS {
        uuid id PK
        text slug UK
        text name
        text description
        int price_modifier "基本料金への加算額(円)"
    }

    RESERVATIONS {
        uuid id PK
        uuid room_id FK
        uuid plan_id FK
        date check_in_date
        date check_out_date
        int guest_count
        text guest_name
        text guest_email
        text guest_phone
        text status "confirmed | cancelled"
        timestamptz created_at
    }

    PAYMENTS {
        uuid id PK
        uuid reservation_id FK
        int amount "円"
        text method "credit | onsite"
        text status "paid | pending"
        timestamptz paid_at
    }
```

## 実DB移行時の設計メモ

- `ROOMS`の`total_units`（同一タイプの客室数）と、対象日程の`RESERVATIONS`件数を突き合わせることで
  空室数を算出する。8室すべてが個別の客室タイプという想定ではなく、客室タイプごとに複数室ある
  ケースも表現できるようにしている。
- **二重予約防止（排他制御）**：実DBではPostgreSQLの`EXCLUDE`制約（`btree_gist`拡張＋
  `daterange`型）で、同一`room_id`・重複する日程範囲の`RESERVATIONS`（`status = 'confirmed'`）を
  DBレベルで拒否する設計を想定している。モック実装では、予約確定時にクライアント側で同じチェックを
  行う関数（`src/lib/reservations/conflict.ts`の`hasOverlap`）として再現し、ロジック自体は
  実DB版と同じ判定条件（日程範囲の重なり判定）で実装する。
- `PAYMENTS`は`RESERVATIONS`と1:1の関係とし、決済ステータスを予約ステータスと分離して持つ
  （将来的な「予約は確定しているが入金待ち」等の状態を表現できるようにするため）。
- `PLANS`はプラン自体を客室から独立させ、複数の客室タイプに同じプランを適用できるようにしている。
