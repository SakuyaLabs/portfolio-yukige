import type { Metadata } from "next";
import AdminGate from "@/components/admin/AdminGate";
import RoomManagement from "@/components/admin/RoomManagement";
import { getRooms } from "@/lib/rooms/data";

export const metadata: Metadata = {
  title: "客室管理",
};

export default async function AdminRoomsPage() {
  const rooms = await getRooms();

  return (
    <AdminGate>
      <RoomManagement rooms={rooms} />
    </AdminGate>
  );
}
