import type { Metadata } from "next";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { getFaqItems } from "@/lib/faq/data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "チェックイン・キャンセルポリシー・お支払いなど、雪解-Yukige-へよくいただくご質問にお答えします。",
};

export default async function FaqPage() {
  const items = await getFaqItems();

  return (
    <main className="flex flex-1 flex-col bg-ink py-section-mobile lg:py-section">
      <div className="mx-auto w-full max-w-3xl px-6 sm:px-12 lg:px-20">
        <p className="font-sans-jp text-sm tracking-[0.2em] text-amber uppercase">FAQ</p>
        <h1 className="font-mincho mt-4 text-3xl leading-[1.6] font-medium text-paper sm:text-4xl">よくあるご質問</h1>
        <p className="font-sans-jp mt-6 text-sm leading-loose text-mist sm:text-base">
          チェックイン・キャンセルポリシー・お支払いについて、よくいただくご質問をまとめました。
        </p>

        <div className="mt-12">
          <FaqAccordion items={items} />
        </div>
      </div>
    </main>
  );
}
