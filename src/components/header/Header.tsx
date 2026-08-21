import Link from "next/link";

const NAV_LINKS = [
  { href: "/rooms", label: "客室紹介" },
  { href: "/experience", label: "温泉・食事" },
  { href: "/access", label: "アクセス" },
  { href: "/faq", label: "FAQ" },
] as const;

/** サイトヘッダー。複数ページ構成のためナビゲーションを持つ（docs/planning.md IA）。 */
export default function Header() {
  return (
    <header className="border-b border-ink-600 bg-ink/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-12 lg:px-20">
        <Link href="/" className="font-mincho text-lg tracking-[0.08em] text-paper">
          雪解-Yukige-
        </Link>
        <nav aria-label="メインナビゲーション">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-sans-jp text-sm text-mist">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors duration-300 hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/reserve"
                className="font-sans-jp inline-flex items-center rounded-sm border border-amber px-5 py-2 text-sm text-amber transition-colors duration-300 hover:bg-amber hover:text-ink"
              >
                予約する
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
