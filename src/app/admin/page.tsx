import type { Metadata } from "next";
import AdminGate from "@/components/admin/AdminGate";
import Dashboard from "@/components/admin/Dashboard";
import { getRooms } from "@/lib/rooms/data";

export const metadata: Metadata = {
  title: "ダッシュボード",
};

export default async function AdminDashboardPage() {
  const rooms = await getRooms();

  return (
    <AdminGate>
      <Dashboard rooms={rooms} />
    </AdminGate>
  );
}
