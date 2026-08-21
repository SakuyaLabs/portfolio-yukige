import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import RoomVisual from "@/components/rooms/RoomVisual";
import { getRoom, getRooms } from "@/lib/rooms/data";

type Props = {
  params: Promise<{ slug: string }>;
};

/**
 * 客室詳細ページ。`generateStaticParams`はデータ取得関数から動的にslugを導出する
 * （④〜⑦で確立した更新漏れ防止の方針）。
 */
export async function generateStaticParams() {
  const rooms = await getRooms();
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = await getRoom(slug);

  if (!room) {
    return { title: "客室が見つかりません" };
  }

  return {
    title: room.name,
    description: room.description,
  };
}

export default async function RoomDetailPage({ params }: Props) {
  const { slug } = await params;
  const room = await getRoom(slug);

  if (!room) {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col bg-ink py-section-mobile lg:py-section">
      <div className="mx-auto w-full max-w-4xl px-6 sm:px-12 lg:px-20">
        <Breadcrumb
          items={[
            { label: "TOP", href: "/" },
            { label: "客室紹介", href: "/rooms" },
            { label: room.name },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="aspect-[4/3] rounded-sm border border-ink-600 bg-ink-800">
            <RoomVisual motif={room.visual} className="h-full w-full p-10" />
          </div>

          <div>
            <h1 className="font-mincho text-3xl leading-[1.6] font-medium text-paper sm:text-4xl">{room.name}</h1>
            <p className="font-sans-jp mt-4 text-sm leading-loose text-mist sm:text-base">{room.description}</p>

            {/* dt/ddはdivでラップせずdl直下に置く（①NAGI Phase 5の反省点） */}
            <dl className="font-sans-jp mt-6 grid grid-cols-[6rem_1fr] gap-y-3 border-t border-ink-600 pt-6 text-sm">
              <dt className="text-mist">定員</dt>
              <dd className="text-paper">{room.capacity}名</dd>
              <dt className="text-mist">室数</dt>
              <dd className="text-paper">{room.totalUnits}室</dd>
              <dt className="text-mist">料金</dt>
              <dd className="text-paper">¥{room.basePrice.toLocaleString()}〜 / 泊（1室あたり）</dd>
            </dl>

            <div className="mt-6">
              <h2 className="font-sans-jp text-sm font-medium text-paper">設備・特徴</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {room.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="font-sans-jp rounded-full border border-ink-600 px-3 py-1 text-xs text-mist"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/reserve?room=${room.slug}`}
              className="font-sans-jp mt-10 inline-flex items-center rounded-sm bg-amber px-8 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
            >
              この客室で予約する
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
