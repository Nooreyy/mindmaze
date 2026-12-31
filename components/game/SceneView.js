"use client";

import { useState } from "react";
import Image from "next/image";
import HintBox from "@/components/game/HintBox";

export default function SceneView({ game, onClue, onHint, onOpenPuzzles }) {
  const [sceneKey, setSceneKey] = useState(game.scenes[0].key);
  const [openClue, setOpenClue] = useState("");

  const scene = game.scenes.find((item) => item.key === sceneKey);
  const clue = game.clues.find((item) => item.key === openClue);

  async function handleSpot(spot) {
    if (spot.isPuzzle) {
      onOpenPuzzles();
      return;
    }
    if (!spot.done) await onClue(spot.key);
    setOpenClue(spot.key);
  }

  return (
    <section>
      <div className="flex flex-wrap gap-3">
        {game.scenes.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={item.key === sceneKey}
            onClick={() => {
              setSceneKey(item.key);
              setOpenClue("");
            }}
            className={`cursor-pointer rounded-full border px-5 py-2 transition ${
              item.key === sceneKey
                ? "border-gold bg-gold text-ink"
                : "border-gold/30 text-muted hover:border-gold hover:text-gold"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* The picture scrolls sideways on a phone, so the spots stay easy to tap */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-gold/30 shadow-[0_0_40px] shadow-gold/10">
        <div className="relative aspect-video min-w-[680px]">
          <Image
            key={scene.key}
            src={scene.image}
            alt={scene.name}
            fill
            loading="eager"
            sizes="(min-width: 1152px) 1120px, 100vw"
            className="object-cover"
          />
          {scene.spots.map((spot) => (
            <button
              key={spot.key}
              type="button"
              aria-label={spot.done ? "Look again" : "Examine this place"}
              onClick={() => handleSpot(spot)}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className={`absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border transition hover:scale-125 ${
                spot.done
                  ? "border-gold bg-gold/80 text-ink"
                  : "border-gold bg-ink/70 text-gold shadow-[0_0_25px_6px] shadow-gold/60 hover:shadow-gold"
              }`}
            >
              {spot.done ? "✓" : "?"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl text-gold">{scene.name}</h2>
          <p className="text-muted">{scene.text}</p>
          <HintBox hint={scene.hint} onHint={() => onHint(scene.key)} />
        </div>

        <div
          aria-live="polite"
          className="min-h-36 rounded-2xl border border-gold/20 bg-panel/60 p-6"
        >
          {clue ? (
            <>
              <h3 className="text-2xl text-gold">{clue.title}</h3>
              <p className="mt-2">{clue.description}</p>
            </>
          ) : (
            <p className="text-muted">
              Click on the glowing marks in the picture to examine them.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
