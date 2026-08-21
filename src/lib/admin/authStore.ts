import { create } from "zustand";
import { persist } from "zustand/middleware";

type AdminAuthState = {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
};

/**
 * 管理画面のモック認証状態。実際の認証は行わず、ログインフォームの必須項目が埋まっていれば
 * ログイン扱いにする（⑦TOKIのマイページと同じモックパターン）。localStorageに永続化し、
 * 管理画面内のページ遷移では再ログインを求めない（企画書⑧「管理画面は認証必須の別ルートとして実装」）。
 */
export const useAdminAuthStore = create<AdminAuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      login: () => set({ isLoggedIn: true }),
      logout: () => set({ isLoggedIn: false }),
    }),
    { name: "yukige-admin-auth" },
  ),
);
