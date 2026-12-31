import Image from "next/image";
import Button from "@/components/ui/Button";
import ChapterCard from "@/components/game/ChapterCard";
import { chapters as allChapters } from "@/data/chapters";
import { getChaptersForUser } from "@/lib/chapters";
import { getVisitor } from "@/lib/session";

const steps = [
  { title: "Investigate", text: "Explore the crime scene and look closely at every corner." },
  { title: "Collect Clues", text: "Save evidence to your board and solve the puzzles." },
  { title: "Question Suspects", text: "Compare their stories and find out who is lying." },
  { title: "Accuse", text: "Name the culprit and earn your detective rank." },
];

// Check who is logged in on every visit
export const dynamic = "force-dynamic";

// Guests see the first case open and the others locked
const guestChapters = allChapters.slice(0, 3).map((chapter) => ({
  ...chapter,
  state: chapter.number === 1 ? "unlocked" : "locked",
}));

export default async function HomePage() {
  const user = await getVisitor();
  const chapters = user
    ? (await getChaptersForUser(user.id)).slice(0, 3)
    : guestChapters;

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="An old haveli under a full moon"
          fill
          preload
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink/80 via-ink/40 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-4 py-20">
          <p className="text-lg text-ivory">
            Welcome, {user ? user.name : "Detective"}
          </p>
          <h1 className="mt-3 bg-linear-to-b from-ivory to-gold bg-clip-text text-6xl leading-tight text-transparent drop-shadow-[0_0_25px_rgba(201,163,92,0.45)] md:text-8xl">
            MindMaze
          </h1>
          <p className="mt-4 max-w-md text-lg text-ivory/80">
            Explore dark crime scenes, collect hidden clues and uncover the
            truth behind every mystery.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={user ? "/dashboard" : "/register"} variant="gold">
              {user ? "Continue Investigation" : "Begin Investigation"}
            </Button>
            <Button href="/about" variant="outline">
              How to Play
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center text-4xl text-gold">How You Solve a Case</h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.title} className="border-t border-gold/40 pt-5">
              <h3 className="text-2xl">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Chapters */}
      <section className="bg-navy/50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-4xl text-gold">Open the Case Files</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {chapters.map((chapter) => (
              <ChapterCard key={chapter.number} chapter={chapter} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href={user ? "/dashboard" : "/login"} variant="outline">
              {user ? "See All Case Files" : "Login to See All Cases"}
            </Button>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="px-4 py-24 text-center">
        <blockquote className="mx-auto max-w-2xl font-heading text-3xl text-ivory italic md:text-4xl">
          “Every secret leaves a trace.”
        </blockquote>
      </section>
    </main>
  );
}
