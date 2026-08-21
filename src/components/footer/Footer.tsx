import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/rooms", label: "客室紹介" },
  { href: "/experience", label: "温泉・食事" },
  { href: "/access", label: "アクセス" },
  { href: "/faq", label: "FAQ" },
  { href: "/admin/login", label: "スタッフ用管理画面" },
] as const;

/** サイトフッター。Concept Project表記を常時明示する（docs/planning.md 方針）。 */
export default function Footer() {
  return (
    <footer className="border-t border-ink-600 bg-ink-800">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-12 lg:px-20">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mincho text-lg tracking-[0.08em] text-paper">雪解-Yukige-</p>
            <p className="font-sans-jp mt-2 text-sm text-mist">静けさの中の、特別な一泊二日</p>
          </div>
          <nav aria-label="フッターナビゲーション">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-sans-jp text-sm text-mist">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors duration-300 hover:text-amber">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-ink-600 pt-6">
          <p className="font-sans-jp text-xs leading-relaxed text-mist">
            本サイトは{" "}
            <a
              href="https://sakuyalabs.com"
              className="text-amber underline decoration-amber/40 underline-offset-2 hover:decoration-amber"
            >
              SakuyaLabs
            </a>{" "}
            によるポートフォリオ用のConcept Project（架空案件）です。実在する旅館ではなく、予約手続きも
            すべてデモであり、実際の課金・宿泊は発生しません。
          </p>
          <p className="font-sans-jp mt-3 text-xs text-mist">© 2026 雪解-Yukige- — Concept Project</p>
        </div>
      </div>
    </footer>
  );
}
