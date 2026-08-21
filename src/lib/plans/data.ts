export type Plan = {
  slug: string;
  name: string;
  description: string;
  /** 客室基本料金への加算額（円/泊、docs/schema.mdのPLANS.price_modifier） */
  priceModifier: number;
};

/**
 * プランデータ。docs/schema.mdのER図に対応する型定義とデータ取得関数を分離した構成
 * （④〜⑦で確立したスキーマ設計パターン）。プランは客室から独立させ、複数の客室タイプに
 * 同じプランを適用できるようにしている。
 */
const PLANS: Plan[] = [
  {
    slug: "sodomari",
    name: "素泊まりプラン",
    description: "食事なし、客室とお風呂のみをご利用いただくシンプルなプランです。",
    priceModifier: 0,
  },
  {
    slug: "yuushoku",
    name: "夕朝食付きプラン",
    description: "地元の食材を使った夕食と、朝食をお付けします。",
    priceModifier: 12000,
  },
  {
    slug: "kaiseki",
    name: "特選会席プラン",
    description: "旬の食材を使った特選会席と、朝食をお付けします。記念日利用に最も選ばれています。",
    priceModifier: 22000,
  },
];

export async function getPlans(): Promise<Plan[]> {
  return PLANS;
}

export async function getPlan(slug: string): Promise<Plan | undefined> {
  return PLANS.find((plan) => plan.slug === slug);
}
