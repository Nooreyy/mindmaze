import { gameError, getGameState, loadGame } from "@/lib/game";
import Progress from "@/models/Progress";

// The player clicked on a clue in a scene
export async function POST(request, { params }) {
  try {
    const game = await loadGame(params);
    if (game.error) return gameError(game.error, game.status);

    const { key } = await request.json();
    const clue = game.clues.find((item) => item.key === key && item.scene);
    if (!clue) return gameError("Nothing here", 404);

    // $addToSet adds the clue only if it is not in the list already
    game.progress = await Progress.findByIdAndUpdate(
      game.progress._id,
      { $addToSet: { foundClues: clue.key } },
      { returnDocument: "after" }
    );

    return Response.json({ game: getGameState(game) });
  } catch (error) {
    console.error("Clue error:", error.message);
    return gameError("Could not save the clue", 500);
  }
}
