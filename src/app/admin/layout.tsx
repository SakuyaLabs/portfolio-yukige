import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";

export const metadata: Metadata = {
  title: {
    default: "管理画面",
    template: "%s | 雪解-Yukige- 管理画面",
  },
};

/**
 * 管理画面（バックオフィス）専用レイアウト。一般ユーザー向けの`(site)/layout.tsx`とは
 * 独立しており、フロントのHeader/Footerを継承しない（docs/planning.md IA）。
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-ink">
      <AdminHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:px-12">{children}</main>
      <footer className="border-t border-ink-600 py-6 text-center">
        <p className="font-sans-jp text-xs text-mist">
          Concept Project by SakuyaLabs — 本管理画面はモック認証・モックデータです
        </p>
      </footer>
    </div>
  );
}
