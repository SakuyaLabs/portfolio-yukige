import { addDays } from "@/lib/date";
import type { Reservation } from "./types";

/**
 * 日程範囲の重なり判定（チェックアウト日は宿泊日に含めない半開区間 [checkIn, checkOut) として扱う）。
 * 実DBではPostgreSQLの`EXCLUDE`制約（`daterange`型）で同じ判定条件をDBレベルで強制する想定
 * （docs/schema.md参照）。モック実装ではこの関数を予約確定時に呼び出し、同じ客室・同じ日程の
 * 二重予約を防ぐ（企画書⑧の技術ポイント「同一客室・同一日程の二重予約を防ぐ排他/競合制御」）。
 */
export function hasOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

/** 指定の客室・日程に対して、既存予約と重なる「確定済み」予約の件数を数える。 */
export function countOverlappingReservations(
  roomSlug: string,
  checkIn: string,
  checkOut: string,
  reservations: Reservation[],
): number {
  return reservations.filter(
    (r) =>
      r.roomSlug === roomSlug &&
      r.status === "confirmed" &&
      hasOverlap(checkIn, checkOut, r.checkIn, r.checkOut),
  ).length;
}

/** 指定の客室・日程に空室があるか（同タイプの総室数 > 重なる予約件数）を判定する。 */
export function isRoomAvailable(
  roomSlug: string,
  totalUnits: number,
  checkIn: string,
  checkOut: string,
  reservations: Reservation[],
): boolean {
  if (!checkIn || !checkOut || checkIn >= checkOut) return false;
  return countOverlappingReservations(roomSlug, checkIn, checkOut, reservations) < totalUnits;
}

/** 指定日1泊分について、残室数を算出する（カレンダー表示用）。 */
export function availableUnitsForNight(roomSlug: string, totalUnits: number, date: string, reservations: Reservation[]): number {
  const nextDayStr = addDays(date, 1);
  const occupied = countOverlappingReservations(roomSlug, date, nextDayStr, reservations);
  return Math.max(totalUnits - occupied, 0);
}
