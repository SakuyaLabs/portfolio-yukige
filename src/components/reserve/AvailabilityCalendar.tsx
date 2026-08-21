"use client";

import { useMemo } from "react";
import { availableUnitsForNight } from "@/lib/reservations/conflict";
import { buildMonthGrid, toDateString } from "@/lib/reservations/calendar";
import type { Reservation } from "@/lib/reservations/types";
import type { Room } from "@/lib/rooms/data";

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

function statusLabel(available: number): { label: string; className: string } {
  if (available <= 0) return { label: "満室", className: "text-red-400" };
  if (available <= 2) return { label: `残${available}室`, className: "text-amber" };
  return { label: "空室あり", className: "text-mist" };
}

type Props = {
  rooms: Room[];
  reservations: Reservation[];
  checkIn: string;
  checkOut: string;
  onSelectDate: (date: string) => void;
};

/**
 * 空室状況の可視化カレンダー（企画書⑧「カレンダーで空室状況を可視化」）。外部ライブラリを使わず
 * 日付計算を素手で実装する（docs/planning.md 技術スタック方針）。全客室タイプを合算した
 * 残室数を日ごとに表示し、日付クリックでチェックイン/チェックアウトを選択できる。
 */
export default function AvailabilityCalendar({ rooms, reservations, checkIn, checkOut, onSelectDate }: Props) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const months = useMemo(() => {
    const base = new Date(today.getFullYear(), today.getMonth(), 1);
    return [0, 1].map((offset) => {
      const monthDate = new Date(base.getFullYear(), base.getMonth() + offset, 1);
      return { year: monthDate.getFullYear(), month: monthDate.getMonth() };
    });
  }, [today]);

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
      {months.map(({ year, month }) => {
        const weeks = buildMonthGrid(year, month);

        return (
          <div key={`${year}-${month}`}>
            <p className="font-sans-jp text-sm font-medium text-paper">
              {year}年{month + 1}月
            </p>
            <table className="mt-3 w-full border-collapse text-center">
              <thead>
                <tr>
                  {WEEKDAYS.map((w) => (
                    <th key={w} scope="col" className="font-sans-jp pb-2 text-xs font-normal text-mist">
                      {w}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weeks.map((week, weekIndex) => (
                  <tr key={weekIndex}>
                    {week.map((date, dayIndex) => {
                      if (!date) return <td key={dayIndex} />;

                      const dateStr = toDateString(date);
                      const isPast = date < today;
                      const available = rooms.reduce(
                        (sum, room) => sum + availableUnitsForNight(room.slug, room.totalUnits, dateStr, reservations),
                        0,
                      );
                      const status = statusLabel(available);
                      const isSelected = dateStr === checkIn || dateStr === checkOut;
                      const isInRange = checkIn && checkOut && dateStr > checkIn && dateStr < checkOut;

                      return (
                        <td key={dayIndex} className="p-0.5">
                          <button
                            type="button"
                            disabled={isPast || available <= 0}
                            onClick={() => onSelectDate(dateStr)}
                            aria-pressed={isSelected}
                            aria-label={`${date.getMonth() + 1}月${date.getDate()}日、${status.label}`}
                            className={`font-sans-jp flex w-full flex-col items-center rounded-sm border px-1 py-1.5 text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                              isSelected
                                ? "border-amber bg-amber/15"
                                : isInRange
                                  ? "border-ink-600 bg-ink-800"
                                  : "border-transparent hover:border-ink-600"
                            }`}
                          >
                            <span className="text-paper">{date.getDate()}</span>
                            {!isPast && <span className={status.className}>{status.label}</span>}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
