"use client";

import { useState } from "react";
import Image from "next/image";

const filters = ["All", "Object", "Document"];

export default function EvidenceBoard({ clues, total }) {
  const [filter, setFilter] = useState("All");

  const visibleClues = clues.filter(
    (clue) => filter === "All" || clue.type === filter
  );

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl text-gold">
          Evidence Board ({clues.length} of {total})
        </h2>
        <div className="flex gap-2">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`cursor-pointer rounded-full border px-4 py-1 transition ${
                filter === name
                  ? "border-gold bg-gold text-ink"
                  : "border-gold/30 text-muted hover:text-gold"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {visibleClues.length === 0 ? (
        <p className="py-16 text-center text-muted">
          Nothing here yet. Search the scenes for clues.
        </p>
      ) : (
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleClues.map((clue) => (
            <li
              key={clue.key}
              className="relative rounded-sm bg-[#e4d3ae] p-5 pt-8 text-[#2a1d10] shadow-[0_10px_30px] shadow-black/60 transition duration-300 odd:-rotate-1 even:rotate-1 hover:rotate-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-3 left-1/2 size-4 -translate-x-1/2 rounded-full bg-crimson shadow-[0_3px_5px] shadow-black/50"
              />
              {clue.image && (
                <div className="relative mb-3 h-36 overflow-hidden">
                  <Image
                    src={clue.image}
                    alt=""
                    fill
                    sizes="360px"
                    className="object-cover"
                  />
                </div>
              )}
              <h3 className="text-xl font-semibold">{clue.title}</h3>
              <p className="mt-2">{clue.description}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
