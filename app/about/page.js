import Image from "next/image";
import Button from "@/components/ui/Button";
import { ranks } from "@/lib/ranks";

export const metadata = {
  title: "How to Play | MindMaze",
};

const rules = [
  {
    title: "Read the case",
    text: "Every chapter starts with a briefing. Remember the names, places and times.",
  },
  {
    title: "Search the scenes",
    text: "Click on anything suspicious. Each clue you find goes to your evidence board.",
  },
  {
    title: "Solve the puzzles",
    text: "Locked boxes and secret codes hide important evidence. Use a hint if you are stuck.",
  },
  {
    title: "Question the suspects",
    text: "Compare what people say with what you found. Someone is lying.",
  },
  {
    title: "Make your accusation",
    text: "Choose the culprit when you are sure. A wrong accusation costs points.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="relative flex min-h-[50vh] items-end overflow-hidden">
        <Image
          src="/images/auth-street.jpg"
          alt="A closed crime scene in an old Lahore street"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/20" />
        <div className="relative mx-auto w-full max-w-4xl px-4 py-12">
          <h1 className="text-5xl text-gold md:text-6xl">How to Play</h1>
          <p className="mt-4 max-w-lg text-lg text-ivory/80">
            You are the detective. Solve one chapter to unlock the next.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-16">
        <ol className="space-y-8">
          {rules.map((rule, index) => (
            <li key={rule.title} className="flex gap-6">
              <span className="w-8 font-heading text-4xl text-gold">
                {index + 1}
              </span>
              <div>
                <h2 className="text-2xl">{rule.title}</h2>
                <p className="mt-1 text-muted">{rule.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-20 text-4xl text-gold">Detective Ranks</h2>
        <ul className="mt-6 divide-y divide-gold/15 rounded-2xl border border-gold/20 bg-panel/60 px-6">
          {ranks.map((rank) => (
            <li key={rank.name} className="flex justify-between py-4">
              <span>{rank.name}</span>
              <span className="text-gold">{rank.points}+ points</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Button href="/dashboard" variant="gold">
            Open the Case Files
          </Button>
        </div>
      </div>
    </main>
  );
}
