import Card from "@/components/ui/Card";
import { requireRole } from "@/lib/session";

export default async function WorkerPage() {
  const user = await requireRole(["worker"]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16">
      <h1 className="text-4xl text-gold">Worker Dashboard</h1>
      <p className="mt-2 text-muted">Welcome, {user.name}</p>

      <Card className="mt-8">
        <h2 className="text-2xl">Your Assigned Chapters</h2>
        <p className="mt-2 text-muted">No chapters are assigned to you yet.</p>
      </Card>
    </main>
  );
}
