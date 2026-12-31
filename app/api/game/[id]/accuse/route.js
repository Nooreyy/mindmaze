import { gameError, getGameState, loadGame } from "@/lib/game";
import { calculateScore } from "@/lib/score";
import Progress from "@/models/Progress";
import User from "@/models/User";

export async function POST(request, { params }) {
  try {
    const game = await loadGame(params);
    if (game.error) return gameError(game.error, game.status);

    const { story, progress, user } = game;
    if (progress.status === "completed") {
      return gameError("You already solved this case", 400);
    }
    if (progress.foundClues.length < story.minimumClues) {
      return gameError(`Find at least ${story.minimumClues} clues first`, 400);
    }

    const { suspects } = await request.json();
    const chosen = [...new Set(Array.isArray(suspects) ? suspects : [])];
    if (chosen.length !== story.culprits.length) {
      return gameError(`Choose ${story.culprits.length} suspects`, 400);
    }

    const correct = chosen.filter((key) => story.culprits.includes(key)).length;

    // Wrong: count the mistake and let the player try again
    if (correct !== story.culprits.length) {
      game.progress = await Progress.findByIdAndUpdate(
        progress._id,
        { $inc: { wrongGuesses: 1 } },
        { returnDocument: "after" }
      );

      const message =
        correct > 0
          ? "You are close, but someone is still hiding."
          : "The evidence does not support this. Look again.";
      return Response.json({ game: getGameState(game), message });
    }

    // Correct: save the score. "status: started" makes sure
    // that the points are given only once.
    const now = new Date();
    const minutes = Math.floor((now - progress.createdAt) / 60000);
    const score = calculateScore(progress, minutes);

    const saved = await Progress.findOneAndUpdate(
      { _id: progress._id, status: "started" },
      { status: "completed", completedAt: now, score },
      { returnDocument: "after" }
    );
    if (!saved) return gameError("You already solved this case", 400);

    await User.findByIdAndUpdate(user.id, { $inc: { totalScore: score } });

    game.progress = saved;
    return Response.json({ game: getGameState(game) });
  } catch (error) {
    console.error("Accuse error:", error.message);
    return gameError("Could not send your accusation", 500);
  }
}
