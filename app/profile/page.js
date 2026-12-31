import { redirect } from "next/navigation";
import ProfileCard from "@/components/profile/ProfileCard";
import Button from "@/components/ui/Button";
import { getAchievements } from "@/lib/achievements";
import { getChaptersForUser } from "@/lib/chapters";
import { getRank } from "@/lib/ranks";
import { getCurrentUser } from "@/lib/session";
import Progress from "@/models/Progress";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const chapters = await getChaptersForUser(user.id);
  const games = await Progress.find({ userId: user.id }).sort({ updatedAt: -1 });
  const solved = games.filter((game) => game.status === "completed");

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16">
      <h1 className="mb-8 text-4xl text-gold md:text-5xl">Detective Profile</h1>

      <ProfileCard user={user} rank={getRank(user.totalScore)} />

      <h2 className="mt-14 mb-6 text-3xl">Achievements</h2>
      <ul className="grid gap-5 sm:grid-cols-3">
        {getAchievements(solved).map((item) => (
          <li
            key={item.name}
            className={`rounded-2xl border p-5 ${
              item.earned
                ? "border-gold/60 bg-gold/10 shadow-[0_0_30px] shadow-gold/20"
                : "border-gold/15 opacity-60"
            }`}
          >
            <h3 className="text-xl text-gold">
              {item.earned ? "★" : "🔒"} {item.name}
            </h3>
            <p className="mt-1 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-14 mb-6 text-3xl">Case History</h2>
      {games.length === 0 ? (
        <div className="rounded-2xl border border-gold/15 bg-panel/60 p-6">
          <p className="mb-5 text-muted">You have not opened a case yet.</p>
          <Button href="/dashboard" variant="gold">
            Open Case Files
          </Button>
        </div>
      ) : (
        <ul className="divide-y divide-gold/15 rounded-2xl border border-gold/15 bg-panel/60 px-6">
          {games.map((game) => (
            <li
              key={game.chapterNumber}
              className="flex flex-wrap items-center justify-between gap-4 py-5"
            >
              <div>
                <h3 className="text-xl">
                  Chapter {game.chapterNumber}:{" "}
                  {
                    chapters.find((item) => item.number === game.chapterNumber)
                      ?.title
                  }
                </h3>
                <p className="text-sm text-muted">
                  {game.foundClues.length} clues, {game.hintsUsed.length} hints,{" "}
                  {game.wrongGuesses} wrong guesses
                </p>
              </div>
              <p className={game.status === "completed" ? "text-gold" : "text-muted"}>
                {game.status === "completed"
                  ? `✓ Solved, ${game.score} points`
                  : "In progress"}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
