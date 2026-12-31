import { gameError, getGameState, loadGame } from "@/lib/game";

export async function GET(request, { params }) {
  try {
    const game = await loadGame(params);
    if (game.error) return gameError(game.error, game.status);

    return Response.json({ game: getGameState(game) });
  } catch (error) {
    console.error("Load game error:", error.message);
    return gameError("Could not load the case", 500);
  }
}
