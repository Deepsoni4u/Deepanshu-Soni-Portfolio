export const instant = false;
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default async function AdminPage() {
  if (!await requireAdmin()) redirect("/admin/login");
  return <AdminDashboard />;
}
