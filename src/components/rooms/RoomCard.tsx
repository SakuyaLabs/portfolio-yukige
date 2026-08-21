import Link from "next/link";
import type { ElementType } from "react";
import type { Room } from "@/lib/rooms/data";
import RoomVisual from "./RoomVisual";

type Props = {
  room: Room;
  headingLevel?: "h2" | "h3";
};

/** 客室一覧カード。名前の見出しレベルは呼び出し元の文脈に応じてpropで切り替える。 */
export default function RoomCard({ room, headingLevel = "h3" }: Props) {
  const Heading = headingLevel as ElementType;

  return (
    <Link
      href={`/rooms/${room.slug}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-ink-600 bg-ink-800 transition-colors hover:border-amber"
    >
      <div className="aspect-[4/3] border-b border-ink-600">
        <RoomVisual motif={room.visual} className="h-full w-full p-6" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Heading className="font-mincho text-xl text-paper transition-colors group-hover:text-amber">
          {room.name}
        </Heading>
        <p className="font-sans-jp mt-3 line-clamp-2 text-sm leading-relaxed text-mist">{room.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-sans-jp text-xs text-mist">定員{room.capacity}名</span>
          <span className="font-sans-jp text-sm text-paper">¥{room.basePrice.toLocaleString()}〜 / 泊</span>
        </div>
      </div>
    </Link>
  );
}
