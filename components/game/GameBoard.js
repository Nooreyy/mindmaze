"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Accusation from "@/components/game/Accusation";
import CaseResult from "@/components/game/CaseResult";
import EvidenceBoard from "@/components/game/EvidenceBoard";
import GameTimer from "@/components/game/GameTimer";
import PuzzleList from "@/components/game/PuzzleList";
import SceneView from "@/components/game/SceneView";
import SuspectList from "@/components/game/SuspectList";

const tabs = ["Scenes", "Suspects", "Puzzles", "Evidence", "Accuse"];

export default function GameBoard({ chapterNumber }) {
  const [game, setGame] = useState(null);
  const [tab, setTab] = useState("Scenes");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load the saved game when the page opens
  useEffect(() => {
    async function loadGame() {
      try {
        const response = await fetch(`/api/game/${chapterNumber}`);
        const data = await response.json();
        if (response.ok) setGame(data.game);
        else setError(data.message);
      } catch {
        setError("Could not load the case");
      }
    }

    loadGame();
  }, [chapterNumber]);

  // Every action works the same way: send it, then show the new game
  async function send(action, body) {
    setMessage("");
    try {
      const response = await fetch(`/api/game/${chapterNumber}/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (data.game) setGame(data.game);
      return { ok: response.ok, message: data.message || "" };
    } catch {
      return { ok: false, message: "Check your internet and try again" };
    }
  }

  async function handleClue(key) {
    const result = await send("clue", { key });
    if (!result.ok) setMessage(result.message);
  }

  async function handleHint(key) {
    const result = await send("hint", { key });
    if (!result.ok) setMessage(result.message);
  }

  async function handleAnswer(key, answer) {
    const result = await send("puzzle", { key, answer });
    return result.ok ? "" : result.message;
  }

  async function handleAccuse(suspects) {
    const result = await send("accuse", { suspects });
    setMessage(result.message);
  }

  if (error) {
    return (
      <main className="px-4 py-32 text-center">
        <p role="alert" className="text-red-400">
          {error}
        </p>
      </main>
    );
  }

  if (!game) {
    return (
      <main className="px-4 py-32 text-center">
        <p role="status" className="animate-pulse text-gold">
          Opening the case...
        </p>
      </main>
    );
  }

  const isSolved = game.status === "completed";
  const visibleTabs = isSolved
    ? ["Result", "Suspects", "Evidence"]
    : tabs;
  const currentTab = visibleTabs.includes(tab) ? tab : visibleTabs[0];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <Link href="/dashboard" className="mb-4 inline-block text-gold hover:underline">
        ← Case Files
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl md:text-5xl">{game.title}</h1>
        <p className="flex gap-6 text-lg">
          <span>
            {game.clues.length}/{game.totalClues} clues
          </span>
          <span className="text-gold">
            <GameTimer
              startedAt={game.startedAt}
              completedAt={game.completedAt}
            />
          </span>
        </p>
      </div>

      <nav
        aria-label="Case sections"
        className="mt-8 mb-8 flex gap-6 overflow-x-auto border-b border-gold/20"
      >
        {visibleTabs.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={currentTab === name}
            onClick={() => {
              setTab(name);
              setMessage("");
            }}
            className={`cursor-pointer border-b-2 pb-3 text-lg whitespace-nowrap transition ${
              currentTab === name
                ? "border-gold text-gold"
                : "border-transparent text-muted hover:text-ivory"
            }`}
          >
            {name}
          </button>
        ))}
      </nav>

      {message && (
        <p
          role="alert"
          className="mb-6 rounded-lg border border-crimson/60 bg-burgundy/30 px-5 py-4"
        >
          {message}
        </p>
      )}

      {currentTab === "Scenes" && (
        <SceneView
          game={game}
          onClue={handleClue}
          onHint={handleHint}
          onOpenPuzzles={() => setTab("Puzzles")}
        />
      )}
      {currentTab === "Suspects" && <SuspectList suspects={game.suspects} />}
      {currentTab === "Puzzles" && (
        <PuzzleList game={game} onAnswer={handleAnswer} onHint={handleHint} />
      )}
      {currentTab === "Evidence" && (
        <EvidenceBoard clues={game.clues} total={game.totalClues} />
      )}
      {currentTab === "Accuse" && (
        <Accusation game={game} onAccuse={handleAccuse} />
      )}
      {currentTab === "Result" && <CaseResult game={game} />}
    </main>
  );
}
