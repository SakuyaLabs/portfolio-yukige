import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RoomOverride = { basePrice: number; totalUnits: number };

type RoomOverridesState = {
  overrides: Record<string, RoomOverride>;
  setOverride: (slug: string, override: RoomOverride) => void;
};

/**
 * 管理画面での客室料金・在庫（残室数）編集を保持するストア（企画書⑧「客室ごとの料金・在庫
 * （残室数）設定」）。localStorageに永続化する。本コンセプトプロジェクトでは管理画面内の
 * 表示にのみ反映し、公開side（/rooms・/reserve等）のデータソースへは反映しない
 * スコープとしている（実DB版では同じテーブルのUPDATEとして両方に反映される想定）。
 */
export const useRoomOverridesStore = create<RoomOverridesState>()(
  persist(
    (set) => ({
      overrides: {},
      setOverride: (slug, override) =>
        set((state) => ({ overrides: { ...state.overrides, [slug]: override } })),
    }),
    { name: "yukige-admin-room-overrides" },
  ),
);
