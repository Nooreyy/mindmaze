import { gameError, getGameState, loadGame } from "@/lib/game";
import Progress from "@/models/Progress";

// key is the key of a scene or a puzzle
export async function POST(request, { params }) {
  try {
    const game = await loadGame(params);
    if (game.error) return gameError(game.error, game.status);

    const { key } = await request.json();
    const places = [...game.story.scenes, ...game.story.puzzles];
    if (!places.some((item) => item.key === key)) {
      return gameError("No hint here", 404);
    }

    if (game.progress.status !== "completed") {
      game.progress = await Progress.findByIdAndUpdate(
        game.progress._id,
        { $addToSet: { hintsUsed: key } },
        { returnDocument: "after" }
      );
    }

    return Response.json({ game: getGameState(game) });
  } catch (error) {
    console.error("Hint error:", error.message);
    return gameError("Could not load the hint", 500);
  }
}
