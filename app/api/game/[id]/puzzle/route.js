import { gameError, getGameState, loadGame } from "@/lib/game";
import Progress from "@/models/Progress";

// "Meet at ten forty." and "MEET AT TEN FORTY" are the same answer
function clean(text) {
  return String(text || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

export async function POST(request, { params }) {
  try {
    const game = await loadGame(params);
    if (game.error) return gameError(game.error, game.status);

    const { key, answer } = await request.json();
    const puzzle = game.story.puzzles.find((item) => item.key === key);
    if (!puzzle) return gameError("Puzzle not found", 404);

    const needs = puzzle.needsClue;
    if (needs && !game.progress.foundClues.includes(needs)) {
      return gameError("Find the clue for this puzzle first", 403);
    }

    if (clean(answer) !== clean(puzzle.answer)) {
      return gameError("That is not right. Look at your evidence again.", 400);
    }

    // A solved puzzle gives a new clue
    game.progress = await Progress.findByIdAndUpdate(
      game.progress._id,
      { $addToSet: { solvedPuzzles: puzzle.key, foundClues: puzzle.prize } },
      { returnDocument: "after" }
    );

    return Response.json({ game: getGameState(game), prize: puzzle.prize });
  } catch (error) {
    console.error("Puzzle error:", error.message);
    return gameError("Could not check the answer", 500);
  }
}
