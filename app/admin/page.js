import UserManager from "@/components/admin/UserManager";
import { requireRole } from "@/lib/session";

export default async function AdminPage() {
  const admin = await requireRole(["admin"]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16">
      <h1 className="text-4xl text-gold">Admin Dashboard</h1>
      <p className="mt-2 text-muted">Welcome, {admin.name}</p>

      <UserManager currentUserId={admin.id} />
    </main>
  );
}
