import ClueManager from "@/components/admin/ClueManager";
import { getCaseList } from "@/data/cases";
import { requireRole } from "@/lib/session";

export default async function WorkerPage() {
  const user = await requireRole(["worker"]);

  // Keep only the chapters that the admin gave to this worker
  const chapters = getCaseList().filter((chapter) =>
    user.assignedChapters.includes(chapter.number)
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16">
      <h1 className="text-4xl text-gold">Worker Dashboard</h1>
      <p className="mt-2 text-muted">
        Welcome, {user.name}. You can manage the clues of your chapters here.
      </p>

      {chapters.length > 0 ? (
        <ClueManager chapters={chapters} />
      ) : (
        <p className="mt-10 rounded-2xl border border-gold/15 bg-panel/60 p-6 text-muted">
          No chapters are assigned to you yet. Please ask an admin.
        </p>
      )}
    </main>
  );
}
