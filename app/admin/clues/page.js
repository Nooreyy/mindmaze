import Link from "next/link";
import ClueManager from "@/components/admin/ClueManager";
import { getCaseList } from "@/data/cases";
import { requireRole } from "@/lib/session";

export default async function AdminCluesPage() {
  await requireRole(["admin"]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16">
      <Link href="/admin" className="text-gold hover:underline">
        ← Admin Dashboard
      </Link>
      <h1 className="mt-4 text-4xl text-gold">Manage Clues</h1>
      <p className="mt-2 text-muted">
        Changes appear in the game as soon as you save them.
      </p>

      <ClueManager chapters={getCaseList()} />
    </main>
  );
}
