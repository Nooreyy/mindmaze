import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { getCase } from "@/data/cases";
import { getChaptersForUser } from "@/lib/chapters";
import { getCurrentUser } from "@/lib/session";

export default async function ChapterPage({ params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const chapters = await getChaptersForUser(user.id);
  const chapter = chapters.find((item) => item.number === Number(id));

  if (!chapter) notFound();

  // Nobody can open a locked chapter by typing its URL
  const isOpen = chapter.state === "unlocked" || chapter.state === "completed";
  if (!isOpen) redirect("/dashboard");

  const story = getCase(chapter.number);

  return (
    <main>
      <section className="relative flex min-h-[88vh] items-center overflow-hidden">
        <Image
          src={chapter.image}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/75 to-ink/20" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-4 py-16">
          <p className="text-gold">
            Chapter {chapter.number}: {chapter.title}
          </p>
          <h1 className="mt-2 max-w-2xl text-5xl md:text-7xl">
            {story ? story.title : chapter.title}
          </h1>

          <div className="mt-6 mb-8 max-w-xl space-y-4 text-lg text-ivory/85">
            {story ? (
              story.briefing.map((text) => <p key={text}>{text}</p>)
            ) : (
              <p>{chapter.summary} The investigation opens soon.</p>
            )}
          </div>

          <div className="flex flex-wrap gap-4">
            {story && (
              <Button href={`/chapters/${chapter.number}/play`} variant="gold">
                {chapter.state === "completed"
                  ? "See the Solved Case"
                  : "Start Investigation"}
              </Button>
            )}
            <Button href="/dashboard" variant="outline">
              Back to Case Files
            </Button>
          </div>
        </div>
      </section>

      {story && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-4xl text-gold">The Suspects</h2>
          <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
            {story.suspects.map((suspect) => (
              <li
                key={suspect.key}
                className="group overflow-hidden rounded-xl border border-gold/25 bg-panel/60 text-center transition duration-300 hover:border-gold hover:shadow-[0_0_30px] hover:shadow-gold/30"
              >
                <div className="relative aspect-4/5 overflow-hidden">
                  <Image
                    src={suspect.image}
                    alt={suspect.name}
                    fill
                    sizes="(min-width: 1024px) 180px, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-lg">{suspect.name}</h3>
                  <p className="text-sm text-muted">{suspect.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
