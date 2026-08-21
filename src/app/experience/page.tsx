import type { Metadata } from "next";
import ExperienceSection from "@/components/experience/ExperienceSection";

export const metadata: Metadata = {
  title: "温泉・食事",
  description: "雪解-Yukige-の温泉と食事へのこだわりをご紹介します。",
};

export default function ExperiencePage() {
  return (
    <main className="flex flex-1 flex-col bg-ink py-section-mobile lg:py-section">
      <div className="mx-auto w-full max-w-4xl px-6 sm:px-12 lg:px-20">
        <p className="font-sans-jp text-sm tracking-[0.2em] text-amber uppercase">Experience</p>
        <h1 className="font-mincho mt-4 text-3xl leading-[1.6] font-medium text-paper sm:text-4xl">温泉・食事</h1>
        <p className="font-sans-jp mt-6 max-w-xl text-sm leading-loose text-mist sm:text-base">
          静けさの中で過ごす時間そのものが、雪解-Yukige-の一番のもてなしだと考えています。
        </p>

        <div className="mt-14">
          <ExperienceSection
            eyebrow="Onsen"
            title="源泉かけ流しの温泉"
            paragraphs={[
              "館内すべての湯船は、加水・循環をしない源泉かけ流しです。季節ごとに変わる湯量・湯温を、そのままお楽しみいただけます。",
              "大浴場は男女入替制のほか、貸切風呂を1日3組限定でご用意しています。記念日には、貸切風呂のご利用をおすすめしています。",
            ]}
            motif="onsen"
          />
          <ExperienceSection
            eyebrow="Dining"
            title="旬を活かした食事"
            paragraphs={[
              "地元の生産者から直接仕入れる食材を中心に、季節ごとに献立を組み立てています。派手な演出よりも、素材そのものの味を大切にしています。",
              "お食事は個室でご用意しており、他のお客様を気にせずゆっくりとお過ごしいただけます。アレルギー等のご要望は予約時にお知らせください。",
            ]}
            motif="dining"
            reverse
          />
        </div>
      </div>
    </main>
  );
}
