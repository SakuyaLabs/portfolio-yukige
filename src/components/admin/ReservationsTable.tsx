"use client";

import { SEED_RESERVATIONS } from "@/lib/reservations/seed";
import { getAllReservations, useReservationStore } from "@/lib/reservations/store";
import { useHasMounted } from "@/lib/useHasMounted";
import type { Room } from "@/lib/rooms/data";

const STATUS_LABEL: Record<string, string> = { confirmed: "確定", cancelled: "キャンセル" };

/**
 * 予約一覧・ステータス管理（企画書⑧「予約一覧・ステータス管理（確定/キャンセル）」）。
 * ユーザーが予約フローで作成した予約のみステータス変更を行える
 * （`SEED_RESERVATIONS`は既存の他のお客様の予約というモック上の位置づけのため、閲覧のみ）。
 */
export default function ReservationsTable({ rooms }: { rooms: Room[] }) {
  const userReservations = useReservationStore((state) => state.reservations);
  const updateStatus = useReservationStore((state) => state.updateStatus);
  const mounted = useHasMounted();

  // マウント前(SSR/ハイドレーション一致パス)はSEED_RESERVATIONSのみの安全なデフォルトで
  // 一覧を描画する。テーブル全体を`mounted`でnull化せず、この計算だけを条件分岐させることで
  // 大きな表が遅れて出現するCLSを避ける（/reserveのReservationFlowと同じ対応）。
  const allReservations = (mounted ? getAllReservations(userReservations) : SEED_RESERVATIONS)
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const userReservationIds = new Set(userReservations.map((r) => r.id));

  return (
    <div>
      <h1 className="font-mincho text-2xl font-medium text-paper">予約一覧</h1>
      <p className="font-sans-jp mt-2 text-sm text-mist">
        全{allReservations.length}件（うちデモ予約フローで作成された{userReservations.length}件はステータス変更が可能です）
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-ink-600">
              {["予約番号", "客室", "日程", "お客様", "金額", "ステータス", "操作"].map((label) => (
                <th key={label} scope="col" className="font-sans-jp px-3 py-3 text-xs font-normal text-mist whitespace-nowrap">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allReservations.map((reservation) => {
              const room = rooms.find((r) => r.slug === reservation.roomSlug);
              const canManage = userReservationIds.has(reservation.id);

              return (
                <tr key={reservation.id} className="border-b border-ink-600">
                  <td className="font-sans-jp px-3 py-3 text-xs whitespace-nowrap text-paper">{reservation.reservationNumber}</td>
                  <td className="font-sans-jp px-3 py-3 text-xs whitespace-nowrap text-mist">{room?.name ?? reservation.roomSlug}</td>
                  <td className="font-sans-jp px-3 py-3 text-xs whitespace-nowrap text-mist">
                    {reservation.checkIn} 〜 {reservation.checkOut}
                  </td>
                  <td className="font-sans-jp px-3 py-3 text-xs whitespace-nowrap text-mist">{reservation.guestName}</td>
                  <td className="font-sans-jp px-3 py-3 text-xs whitespace-nowrap text-paper">
                    ¥{reservation.totalPrice.toLocaleString()}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span
                      className={`font-sans-jp rounded-full border px-2.5 py-1 text-xs ${
                        reservation.status === "confirmed"
                          ? "border-amber/40 bg-amber/10 text-amber"
                          : "border-ink-600 text-mist"
                      }`}
                    >
                      {STATUS_LABEL[reservation.status]}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {canManage ? (
                      <button
                        type="button"
                        onClick={() => updateStatus(reservation.id, reservation.status === "confirmed" ? "cancelled" : "confirmed")}
                        className="font-sans-jp text-xs text-mist underline decoration-mist/30 underline-offset-2 hover:text-amber"
                      >
                        {reservation.status === "confirmed" ? "キャンセルにする" : "確定に戻す"}
                      </button>
                    ) : (
                      <span className="font-sans-jp text-xs text-mist/50">閲覧のみ</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
