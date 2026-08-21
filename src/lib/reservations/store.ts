import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SEED_RESERVATIONS } from "./seed";
import type { Reservation, ReservationStatus } from "./types";

type ReservationState = {
  /** ユーザーが予約フローで作成した予約（localStorageに永続化）。 */
  reservations: Reservation[];
  addReservation: (reservation: Reservation) => void;
  updateStatus: (id: string, status: ReservationStatus) => void;
};

/**
 * 予約のグローバルステート。⑦TOKIのカートストアと同じ設計方針でZustand + `persist`を使う。
 * ここに保存されるのはユーザーが予約フローで作成した予約のみで、`SEED_RESERVATIONS`
 * （最初から入っている他のお客様の予約）とは別管理。空室判定・管理画面での一覧表示は
 * 両方を合成した`getAllReservations()`を通して行う。
 */
export const useReservationStore = create<ReservationState>()(
  persist(
    (set) => ({
      reservations: [],
      addReservation: (reservation) => set((state) => ({ reservations: [...state.reservations, reservation] })),
      updateStatus: (id, status) =>
        set((state) => ({
          reservations: state.reservations.map((r) => (r.id === id ? { ...r, status } : r)),
        })),
    }),
    { name: "yukige-reservations" },
  ),
);

/** シードデータとユーザー作成分を合成した全予約一覧（空室判定・管理画面で使用）。 */
export function getAllReservations(userReservations: Reservation[]): Reservation[] {
  return [...SEED_RESERVATIONS, ...userReservations];
}
