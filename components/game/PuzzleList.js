"use client";

import { useState } from "react";
import HintBox from "@/components/game/HintBox";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

function Puzzle({ puzzle, onAnswer, onHint }) {
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!answer.trim()) {
      setError("Write your answer first");
      return;
    }
    // onAnswer returns an error message, or nothing if the answer is right
    setError((await onAnswer(puzzle.key, answer)) || "");
  }

  return (
    <li className="rounded-2xl border border-gold/20 bg-panel/60 p-6">
      <h3 className="text-2xl">{puzzle.title}</h3>
      <p className="mt-2 mb-5 text-muted">{puzzle.question}</p>

      {puzzle.solved ? (
        <p className="text-gold">
          ✓ Solved. New evidence is on your evidence board.
        </p>
      ) : (
        <div className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Your answer"
              name={`answer-${puzzle.key}`}
              autoComplete="off"
              value={answer}
              onChange={(event) => {
                setAnswer(event.target.value);
                setError("");
              }}
              error={error}
            />
            <Button type="submit">Try Answer</Button>
          </form>
          <HintBox hint={puzzle.hint} onHint={() => onHint(puzzle.key)} />
        </div>
      )}
    </li>
  );
}

export default function PuzzleList({ game, onAnswer, onHint }) {
  const hidden = game.totalPuzzles - game.puzzles.length;

  return (
    <section>
      <h2 className="text-3xl text-gold">Puzzles</h2>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {game.puzzles.map((puzzle) => (
          <Puzzle
            key={puzzle.key}
            puzzle={puzzle}
            onAnswer={onAnswer}
            onHint={onHint}
          />
        ))}
      </ul>
      {hidden > 0 && (
        <p className="mt-6 text-muted">
          Another puzzle is hidden in the scenes. Find its clue first.
        </p>
      )}
    </section>
  );
}
