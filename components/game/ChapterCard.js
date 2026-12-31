import Image from "next/image";
import Button from "@/components/ui/Button";

const labels = {
  completed: "✓ Solved",
  unlocked: "Open Case",
  locked: "🔒 Locked",
  soon: "🔒 Coming Soon",
};

export default function ChapterCard({ chapter }) {
  const isOpen = chapter.state === "unlocked" || chapter.state === "completed";

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-panel/60 transition duration-300 ${
        isOpen
          ? "border-gold/60 shadow-[0_0_30px] shadow-gold/20 hover:-translate-y-1 hover:shadow-[0_0_45px] hover:shadow-gold/40"
          : "border-gold/15"
      }`}
    >
      <div className="relative h-44 overflow-hidden">
        <Image
          src={chapter.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition duration-700 ${
            isOpen ? "group-hover:scale-110" : "opacity-75 grayscale-60"
          }`}
        />
        <div className="absolute inset-0 bg-linear-to-t from-panel to-transparent" />
        <p className="absolute bottom-3 left-5 rounded-full border border-gold/40 bg-ink/80 px-3 py-1 text-sm text-gold">
          Chapter {chapter.number}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl">{chapter.title}</h3>
        <p className="mt-2 flex-1 text-muted">{chapter.summary}</p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-sm text-muted">{chapter.difficulty}</span>
          {isOpen ? (
            <Button href={`/chapters/${chapter.number}`}>
              {labels[chapter.state]}
            </Button>
          ) : (
            <span className="py-3 text-muted">{labels[chapter.state]}</span>
          )}
        </div>
      </div>
    </article>
  );
}
