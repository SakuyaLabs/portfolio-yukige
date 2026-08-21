"use client";

import Link from "next/link";
import { useAdminAuthStore } from "@/lib/admin/authStore";
import { useHasMounted } from "@/lib/useHasMounted";

/**
 * 管理画面の認証ゲート。モック認証（`useAdminAuthStore`）が未ログイン状態の場合、
 * ページ内容の代わりにログイン案内を表示する（企画書⑧「管理画面は認証必須の別ルートとして実装」）。
 */
export default function AdminGate({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useAdminAuthStore((state) => state.isLoggedIn);
  const mounted = useHasMounted();

  if (!mounted) return null;

  if (!isLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <p className="font-sans-jp text-sm leading-loose text-mist">
          このページはスタッフ用管理画面です。ログインが必要です。
        </p>
        <Link
          href="/admin/login"
          className="font-sans-jp mt-6 inline-flex items-center rounded-sm bg-amber px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
        >
          ログインページへ
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
