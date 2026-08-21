import type { Metadata } from "next";
import ReservationFlow from "@/components/reserve/ReservationFlow";
import { formatDateLocal } from "@/lib/date";
import { getPlans } from "@/lib/plans/data";
import { getRooms } from "@/lib/rooms/data";

export const metadata: Metadata = {
  title: "予約",
  description: "空室状況を確認し、客室・プランを選択してご予約いただけます。",
};

type Props = {
  searchParams: Promise<{ checkIn?: string; checkOut?: string; guests?: string; room?: string }>;
};

export default async function ReservePage({ searchParams }: Props) {
  const [rooms, plans, params] = await Promise.all([getRooms(), getPlans(), searchParams]);

  const today = new Date();
  const defaultCheckIn = new Date(today);
  defaultCheckIn.setDate(today.getDate() + 1);
  const defaultCheckOut = new Date(today);
  defaultCheckOut.setDate(today.getDate() + 2);

  const initialCheckIn = params.checkIn || formatDateLocal(defaultCheckIn);
  const initialCheckOut = params.checkOut || formatDateLocal(defaultCheckOut);
  const initialGuests = Number(params.guests) > 0 ? Number(params.guests) : 2;
  const initialRoomSlug = rooms.some((room) => room.slug === params.room) ? params.room : undefined;

  return (
    <main className="flex flex-1 flex-col bg-ink py-section-mobile lg:py-section">
      <div className="mx-auto w-full max-w-4xl px-6 sm:px-12 lg:px-20">
        <p className="font-sans-jp text-sm tracking-[0.2em] text-amber uppercase">Reserve</p>
        <h1 className="font-mincho mt-4 text-3xl leading-[1.6] font-medium text-paper sm:text-4xl">予約</h1>
        <p className="font-sans-jp mt-6 max-w-xl text-sm leading-loose text-mist sm:text-base">
          日程・人数から空室状況をご確認いただき、客室・プランをお選びください。
        </p>

        <ReservationFlow
          rooms={rooms}
          plans={plans}
          initialCheckIn={initialCheckIn}
          initialCheckOut={initialCheckOut}
          initialGuests={initialGuests}
          initialRoomSlug={initialRoomSlug}
        />
      </div>
    </main>
  );
}
