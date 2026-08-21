"use client";

import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatDateLocal } from "@/lib/date";
import { SEED_RESERVATIONS } from "@/lib/reservations/seed";
import { getAllReservations, useReservationStore } from "@/lib/reservations/store";
import { useHasMounted } from "@/lib/useHasMounted";
import type { Room } from "@/lib/rooms/data";

const PIE_COLORS = ["var(--color-amber)", "var(--color-indigo-soft)", "#8f9fc9", "#d9b077"];

/**
 * 簡易売上ダッシュボード（企画書⑧「簡易売上ダッシュボード」）。Rechartsでグラフ表示する。
 * SEED_RESERVATIONS（既存の他のお客様の予約）とユーザー作成分を合成した実データ構造に対して
 * 集計ロジックを実行する。
 */
export default function Dashboard({ rooms }: { rooms: Room[] }) {
  const userReservations = useReservationStore((state) => state.reservations);
  const mounted = useHasMounted();

  // マウント前(SSR/ハイドレーション一致パス)はSEED_RESERVATIONSのみの安全なデフォルトで
  // 計算する。コンポーネント全体を`mounted`でnull化せず、この計算だけを条件分岐させることで
  // 大きなダッシュボードが遅れて出現するCLSを避ける（/reserveのReservationFlowと同じ対応）。
  const allReservations = useMemo(
    () => (mounted ? getAllReservations(userReservations) : SEED_RESERVATIONS),
    [mounted, userReservations],
  );

  const stats = useMemo(() => {
    const confirmed = allReservations.filter((r) => r.status === "confirmed");
    const totalRevenue = confirmed.reduce((sum, r) => sum + r.totalPrice, 0);
    const totalCount = confirmed.length;
    const avgPrice = totalCount > 0 ? Math.round(totalRevenue / totalCount) : 0;

    const today = new Date();
    const dailyRevenue = Array.from({ length: 14 }, (_, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (13 - i));
      const dateStr = formatDateLocal(date);
      const revenue = confirmed
        .filter((r) => formatDateLocal(new Date(r.createdAt)) === dateStr)
        .reduce((sum, r) => sum + r.totalPrice, 0);
      return { date: dateStr.slice(5), revenue };
    });

    const roomBreakdown = rooms
      .map((room) => ({
        name: room.name,
        count: confirmed.filter((r) => r.roomSlug === room.slug).length,
      }))
      .filter((entry) => entry.count > 0);

    return { totalRevenue, totalCount, avgPrice, dailyRevenue, roomBreakdown };
  }, [allReservations, rooms]);

  return (
    <div>
      <h1 className="font-mincho text-2xl font-medium text-paper">ダッシュボード</h1>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-sm border border-ink-600 bg-ink-800 p-5">
          <p className="font-sans-jp text-xs text-mist">総予約件数</p>
          <p className="font-mincho mt-2 text-2xl text-paper">{stats.totalCount}件</p>
        </div>
        <div className="rounded-sm border border-ink-600 bg-ink-800 p-5">
          <p className="font-sans-jp text-xs text-mist">合計売上</p>
          <p className="font-mincho mt-2 text-2xl text-amber">¥{stats.totalRevenue.toLocaleString()}</p>
        </div>
        <div className="rounded-sm border border-ink-600 bg-ink-800 p-5">
          <p className="font-sans-jp text-xs text-mist">平均予約単価</p>
          <p className="font-mincho mt-2 text-2xl text-paper">¥{stats.avgPrice.toLocaleString()}</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-sm border border-ink-600 bg-ink-800 p-5">
          <h2 className="font-sans-jp text-sm font-medium text-paper">売上推移（直近14日、予約作成日ベース）</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.dailyRevenue}>
                <CartesianGrid stroke="var(--color-ink-600)" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="var(--color-mist)" fontSize={11} />
                <YAxis stroke="var(--color-mist)" fontSize={11} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ background: "var(--color-ink)", border: "1px solid var(--color-ink-600)", fontSize: 12 }}
                  formatter={(value) => [`¥${Number(value ?? 0).toLocaleString()}`, "売上"]}
                />
                <Bar dataKey="revenue" fill="var(--color-amber)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-sm border border-ink-600 bg-ink-800 p-5">
          <h2 className="font-sans-jp text-sm font-medium text-paper">客室タイプ別予約件数</h2>
          <div className="mt-4 h-64">
            {stats.roomBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={stats.roomBreakdown} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                    {stats.roomBreakdown.map((entry, index) => (
                      <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend
                    wrapperStyle={{ fontSize: 12, color: "var(--color-mist)" }}
                    formatter={(value) => <span style={{ color: "var(--color-mist)" }}>{value}</span>}
                  />
                  <Tooltip contentStyle={{ background: "var(--color-ink)", border: "1px solid var(--color-ink-600)", fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="font-sans-jp text-sm text-mist">予約データがありません。</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
