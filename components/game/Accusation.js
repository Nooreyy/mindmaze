"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Accusation({ game, onAccuse }) {
  const [chosen, setChosen] = useState([]);
  const [sending, setSending] = useState(false);

  const missing = game.minimumClues - game.clues.length;

  if (missing > 0) {
    return (
      <section className="py-16 text-center">
        <h2 className="text-3xl text-gold">You are not ready yet</h2>
        <p className="mt-3 text-muted">
          Find {missing} more {missing === 1 ? "clue" : "clues"} before you
          accuse anyone.
        </p>
      </section>
    );
  }

  function toggle(key) {
    if (chosen.includes(key)) {
      setChosen(chosen.filter((item) => item !== key));
    } else if (chosen.length < game.culpritCount) {
      setChosen([...chosen, key]);
    }
  }

  async function handleAccuse() {
    setSending(true);
    await onAccuse(chosen);
    setSending(false);
    setChosen([]);
  }

  return (
    <section>
      <h2 className="text-3xl text-gold">Final Accusation</h2>
      <p className="mt-2 text-muted">
        {game.culpritCount === 1
          ? "One person did this. Choose carefully."
          : "Two people did this together. Choose both."}{" "}
        A wrong accusation costs 100 points.
      </p>

      <ul className="mt-6 flex flex-wrap justify-center gap-5">
        {game.suspects.map((suspect) => {
          const isChosen = chosen.includes(suspect.key);
          return (
            <li key={suspect.key} className="w-36 sm:w-40">
              <button
                type="button"
                aria-pressed={isChosen}
                onClick={() => toggle(suspect.key)}
                className={`w-full cursor-pointer overflow-hidden rounded-xl border bg-panel/60 transition duration-300 ${
                  isChosen
                    ? "border-crimson shadow-[0_0_35px] shadow-crimson/60"
                    : "border-gold/25 hover:border-gold"
                }`}
              >
                <span className="relative block aspect-4/5">
                  <Image
                    src={suspect.image}
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </span>
                <span className="block p-3">{suspect.name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 text-center">
        <Button
          type="button"
          onClick={handleAccuse}
          disabled={chosen.length !== game.culpritCount || sending}
        >
          {sending ? "Checking the evidence..." : "Make Your Accusation"}
        </Button>
      </div>
    </section>
  );
}
