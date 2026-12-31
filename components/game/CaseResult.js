import Image from "next/image";
import GameTimer from "@/components/game/GameTimer";
import Button from "@/components/ui/Button";

export default function CaseResult({ game }) {
  const culprits = game.suspects.filter((suspect) =>
    game.culprits.includes(suspect.key)
  );

  return (
    <section className="text-center">
      <h2 className="text-5xl text-gold drop-shadow-[0_0_25px_rgba(201,163,92,0.5)] md:text-6xl">
        Case Solved
      </h2>

      <div className="mt-10 flex justify-center gap-6">
        {culprits.map((suspect) => (
          <figure key={suspect.key} className="w-40">
            <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-crimson shadow-[0_0_35px] shadow-crimson/50">
              <Image
                src={suspect.image}
                alt=""
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3">{suspect.name}</figcaption>
          </figure>
        ))}
      </div>

      <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-6 md:grid-cols-4">
        <div>
          <dt className="text-muted">Score</dt>
          <dd className="text-3xl text-gold">{game.score}</dd>
        </div>
        <div>
          <dt className="text-muted">Time</dt>
          <dd className="text-3xl">
            <GameTimer
              startedAt={game.startedAt}
              completedAt={game.completedAt}
            />
          </dd>
        </div>
        <div>
          <dt className="text-muted">Clues</dt>
          <dd className="text-3xl">
            {game.clues.length}/{game.totalClues}
          </dd>
        </div>
        <div>
          <dt className="text-muted">Wrong guesses</dt>
          <dd className="text-3xl">{game.wrongGuesses}</dd>
        </div>
      </dl>

      <div className="mx-auto mt-10 max-w-2xl space-y-4 text-left text-lg">
        {game.ending.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>

      <div className="mt-10">
        <Button href="/dashboard" variant="gold">
          Open the Next Case
        </Button>
      </div>
    </section>
  );
}
