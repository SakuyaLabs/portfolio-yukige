import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "アクセス",
  description: "雪解-Yukige-へのアクセス方法をご案内します。",
};

const ACCESS_ENTRIES: { term: string; description: string }[] = [
  { term: "所在地", description: "架空案件のため非公開（Concept Project）" },
  { term: "電車でお越しの場合", description: "最寄駅より送迎バスで約25分（送迎バスは要予約、1日4便運行）" },
  { term: "お車でお越しの場合", description: "最寄インターチェンジより約20分。全8台分の駐車場を無料でご利用いただけます" },
  { term: "送迎について", description: "最寄駅からの送迎バスは予約制です。ご予約確定後のご案内メールにて時刻表をお送りします（デモのため実際には送信されません）" },
  { term: "チェックイン", description: "15:00〜19:00" },
  { term: "チェックアウト", description: "〜11:00" },
];

export default function AccessPage() {
  return (
    <main className="flex flex-1 flex-col bg-ink py-section-mobile lg:py-section">
      <div className="mx-auto w-full max-w-3xl px-6 sm:px-12 lg:px-20">
        <p className="font-sans-jp text-sm tracking-[0.2em] text-amber uppercase">Access</p>
        <h1 className="font-mincho mt-4 text-3xl leading-[1.6] font-medium text-paper sm:text-4xl">アクセス</h1>
        <p className="font-sans-jp mt-6 max-w-xl text-sm leading-loose text-mist sm:text-base">
          静かな山間にございます。電車・お車、いずれの場合も送迎・駐車場をご用意しています。
        </p>

        {/* dt/ddはdivでラップせずdl直下に置く（①NAGI Phase 5の反省点） */}
        <dl className="font-sans-jp mt-12 grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-[10rem_1fr]">
          {ACCESS_ENTRIES.map((entry) => (
            <AccessEntryRow key={entry.term} term={entry.term} description={entry.description} />
          ))}
        </dl>
      </div>
    </main>
  );
}

function AccessEntryRow({ term, description }: { term: string; description: string }) {
  return (
    <>
      <dt className="border-t border-ink-600 pt-4 text-sm text-mist first-of-type:border-t-0 first-of-type:pt-0 sm:py-5 sm:first-of-type:py-5">
        {term}
      </dt>
      <dd className="pb-4 text-sm text-paper sm:border-t sm:border-ink-600 sm:py-5 sm:first-of-type:border-t-0">
        {description}
      </dd>
    </>
  );
}
