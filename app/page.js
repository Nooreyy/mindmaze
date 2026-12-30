import Image from "next/image";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const steps = [
  { title: "Investigate", text: "Explore the crime scene and look closely at every corner." },
  { title: "Collect Clues", text: "Save evidence to your board and solve the puzzles." },
  { title: "Question Suspects", text: "Compare their stories and find out who is lying." },
  { title: "Accuse", text: "Name the culprit and earn your detective rank." },
];

const chapters = [
  { number: 1, title: "Murder Mystery", text: "A death in an old Lahore haveli.", open: true },
  { number: 2, title: "College Campus Mystery", text: "A student disappears without a trace.", open: false },
  { number: 3, title: "Coming Soon", text: "This case file is still sealed.", open: false },
];

export default function HomePage() {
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
          <p className="text-lg text-ivory">Welcome, Detective</p>
          <h1 className="mt-3 bg-linear-to-b from-ivory to-gold bg-clip-text text-6xl leading-tight text-transparent drop-shadow-[0_0_25px_rgba(201,163,92,0.45)] md:text-8xl">
            MindMaze
          </h1>
          <p className="mt-4 max-w-md text-lg text-ivory/80">
            Explore dark crime scenes, collect hidden clues and uncover the
            truth behind every mystery.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/register" variant="gold">
              Begin Investigation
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
              <Card
                key={chapter.number}
                className={
                  chapter.open
                    ? "border-gold/60 shadow-[0_0_35px] shadow-gold/20"
                    : "opacity-70"
                }
              >
                <p className="text-sm text-gold">Chapter {chapter.number}</p>
                <h3 className="mt-2 text-2xl">{chapter.title}</h3>
                <p className="mt-2 mb-6 text-muted">{chapter.text}</p>
                {chapter.open ? (
                  <Button href="/register">Play Now</Button>
                ) : (
                  <p className="py-3 text-muted">🔒 Locked</p>
                )}
              </Card>
            ))}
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
