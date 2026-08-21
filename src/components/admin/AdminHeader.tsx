"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAdminAuthStore } from "@/lib/admin/authStore";
import { useHasMounted } from "@/lib/useHasMounted";

const NAV_LINKS = [
  { href: "/admin", label: "ダッシュボード" },
  { href: "/admin/reservations", label: "予約一覧" },
  { href: "/admin/rooms", label: "客室管理" },
] as const;

/** 管理画面専用のヘッダー。一般ユーザー向けHeaderとは別コンポーネントとして完全に切り分ける。 */
export default function AdminHeader() {
  const router = useRouter();
  const isLoggedIn = useAdminAuthStore((state) => state.isLoggedIn);
  const logout = useAdminAuthStore((state) => state.logout);
  const mounted = useHasMounted();

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  return (
    <header className="border-b border-ink-600 bg-ink-800">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-12">
        <div className="flex items-center gap-6">
          <span className="font-mincho text-base text-paper">雪解-Yukige- 管理画面</span>
          {mounted && isLoggedIn && (
            <nav aria-label="管理画面ナビゲーション">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans-jp text-sm text-mist">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors duration-300 hover:text-amber">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        <div className="flex items-center gap-4 font-sans-jp text-sm text-mist">
          <Link href="/" className="transition-colors hover:text-amber">
            サイトを見る
          </Link>
          {mounted && isLoggedIn && (
            <button type="button" onClick={handleLogout} className="transition-colors hover:text-amber">
              ログアウト
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
