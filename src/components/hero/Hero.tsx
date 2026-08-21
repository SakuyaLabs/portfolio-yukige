import HeroStatement from "./HeroStatement";
import HeroVisual from "./HeroVisual";

/**
 * TOPページ セクション1｜Hero
 * 世界観訴求＋簡易空室検索をファーストビューに設置する（docs/planning.md IA、企画書⑧サイト構成1.）。
 */
export default function Hero() {
  return (
    <section className="relative flex min-h-[42rem] items-center overflow-hidden">
      <HeroVisual />
      <div className="relative mx-auto w-full max-w-6xl px-6 py-24 sm:px-12 lg:px-20">
        <HeroStatement />
      </div>
    </section>
  );
}
