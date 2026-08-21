import ExperienceVisual from "./ExperienceVisual";

type Props = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  motif: "onsen" | "dining";
  reverse?: boolean;
};

/** 温泉・食事セクションで共通利用する2カラムレイアウト（ビジュアル＋本文）。 */
export default function ExperienceSection({ eyebrow, title, paragraphs, motif, reverse = false }: Props) {
  return (
    <section className="border-t border-ink-600 py-14 first:border-t-0 first:pt-0">
      <div className={`grid grid-cols-1 gap-8 sm:grid-cols-2 sm:items-center ${reverse ? "sm:[&>*:first-child]:order-2" : ""}`}>
        <div className="aspect-[4/3] overflow-hidden rounded-sm border border-ink-600">
          <ExperienceVisual motif={motif} />
        </div>
        <div>
          <p className="font-sans-jp text-sm tracking-[0.2em] text-amber uppercase">{eyebrow}</p>
          <h2 className="font-mincho mt-3 text-2xl font-medium text-paper sm:text-3xl">{title}</h2>
          <div className="mt-5 space-y-4">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="font-sans-jp text-sm leading-loose text-mist sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
