import type { Metadata } from "next";
import AdminGate from "@/components/admin/AdminGate";
import ReservationsTable from "@/components/admin/ReservationsTable";
import { getRooms } from "@/lib/rooms/data";

export const metadata: Metadata = {
  title: "予約一覧",
};

export default async function AdminReservationsPage() {
  const rooms = await getRooms();

  return (
    <AdminGate>
      <ReservationsTable rooms={rooms} />
    </AdminGate>
  );
}
