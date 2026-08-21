export type RoomVisualMotif = "mountain" | "water" | "lantern" | "cloud";

export type Room = {
  id: string;
  slug: string;
  name: string;
  capacity: number;
  basePrice: number;
  description: string;
  amenities: string[];
  /** 同一タイプの客室数（docs/schema.mdのROOMS.total_units）。空室判定の基準になる。 */
  totalUnits: number;
  /** 写真の代わりに使う抽象ビジュアルのモチーフ（RoomVisual参照）。 */
  visual: RoomVisualMotif;
};

/**
 * 客室データ。docs/schema.mdのER図に対応する型定義とデータ取得関数を分離した構成
 * （④〜⑦で確立したCMS/実DB移行想定のスキーマ設計パターン）。
 * 客室数8室を4タイプ×2室で構成し、同一タイプ内での空室管理（totalUnits）を意味のある形にする。
 */
const ROOMS: Room[] = [
  {
    id: "room-01",
    slug: "bousetsu",
    name: "望雪の間",
    capacity: 2,
    basePrice: 68000,
    description:
      "山並みを一望できる露天風呂付きの客室です。雪解けの季節は、朝靄の中に浮かぶ稜線を湯船から眺めることができます。",
    amenities: ["露天風呂付き", "山の眺望", "囲炉裏スペース", "禁煙"],
    totalUnits: 2,
    visual: "mountain",
  },
  {
    id: "room-02",
    slug: "mizuoto",
    name: "水音の間",
    capacity: 2,
    basePrice: 62000,
    description:
      "渓流のせせらぎが聞こえる客室です。内風呂は檜造りで、湯上がりに川音を聞きながら過ごすひとときを大切にしています。",
    amenities: ["檜の内風呂", "渓流沿い", "縁側", "禁煙"],
    totalUnits: 2,
    visual: "water",
  },
  {
    id: "room-03",
    slug: "tourou",
    name: "灯篭の間",
    capacity: 3,
    basePrice: 58000,
    description:
      "手入れの行き届いた庭園を望む客室です。夜には灯篭の灯りが庭に浮かび、静かな時間を演出します。3名様までご利用いただけます。",
    amenities: ["庭園ビュー", "内風呂", "掘りごたつ", "禁煙"],
    totalUnits: 2,
    visual: "lantern",
  },
  {
    id: "room-04",
    slug: "unjou",
    name: "雲上の間",
    capacity: 2,
    basePrice: 92000,
    description:
      "最上階に位置する、当館最上級の客室です。展望露天風呂からは雲海のように広がる山々を望むことができます。記念日利用に最も選ばれています。",
    amenities: ["展望露天風呂付き", "最上階", "山の眺望", "ウェルカムドリンク", "禁煙"],
    totalUnits: 2,
    visual: "cloud",
  },
];

export async function getRooms(): Promise<Room[]> {
  return ROOMS;
}

export async function getRoom(slug: string): Promise<Room | undefined> {
  return ROOMS.find((room) => room.slug === slug);
}
