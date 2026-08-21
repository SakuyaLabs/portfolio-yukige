import type { Metadata } from "next";
import RoomCard from "@/components/rooms/RoomCard";
import { getRooms } from "@/lib/rooms/data";

export const metadata: Metadata = {
  title: "客室紹介",
  description: "雪解-Yukige-の客室一覧。全4タイプ、客室数8室からお選びいただけます。",
};

export default async function RoomsPage() {
  const rooms = await getRooms();

  return (
    <main className="flex flex-1 flex-col bg-ink py-section-mobile lg:py-section">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-12 lg:px-20">
        <p className="font-sans-jp text-sm tracking-[0.2em] text-amber uppercase">Rooms</p>
        <h1 className="font-mincho mt-4 text-3xl leading-[1.6] font-medium text-paper sm:text-4xl">客室紹介</h1>
        <p className="font-sans-jp mt-6 max-w-xl text-sm leading-loose text-mist sm:text-base">
          全4タイプ、客室数8室。それぞれ異なる眺望と設えで、静かな時間をお届けします。
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} headingLevel="h2" />
          ))}
        </div>
      </div>
    </main>
  );
}
