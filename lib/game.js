import { getCase } from "@/data/cases";
import { getChaptersForUser } from "@/lib/chapters";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import Clue from "@/models/Clue";
import Progress from "@/models/Progress";

// Returns the clues of a chapter. The first time, it saves them in the database.
export async function getClues(number) {
  await connectDB();

  if ((await Clue.countDocuments({ chapterNumber: number })) === 0) {
    const firstClues = getCase(number).clues;
    await Clue.insertMany(
      firstClues.map((clue) => ({ ...clue, chapterNumber: number }))
    );
  }

  return Clue.find({ chapterNumber: number }).sort({ _id: 1 });
}

// Checks the user and the chapter, then loads everything the game needs.
// Returns { error } or { user, number, story, clues, progress }.
export async function loadGame(params) {
  const user = await getCurrentUser();
  if (!user) return { error: "Please log in", status: 401 };

  const { id } = await params;
  const number = Number(id);
  const story = getCase(number);
  if (!story) return { error: "Chapter not found", status: 404 };

  const chapters = await getChaptersForUser(user.id);
  const chapter = chapters.find((item) => item.number === number);
  if (chapter?.state !== "unlocked" && chapter?.state !== "completed") {
    return { error: "This chapter is locked", status: 403 };
  }

  const clues = await getClues(number);

  // Find the saved game, or start a new one
  const progress = await Progress.findOneAndUpdate(
    { userId: user.id, chapterNumber: number },
    {},
    { upsert: true, returnDocument: "after" }
  );

  return { user, number, story, clues, progress };
}

// Builds the data for the browser. Secret answers are never included.
export function getGameState({ number, story, clues, progress }) {
  const found = progress.foundClues;
  const solved = progress.solvedPuzzles;
  const hints = progress.hintsUsed;
  const completed = progress.status === "completed";

  return {
    number,
    title: story.title,
    status: progress.status,
    startedAt: progress.createdAt,
    completedAt: progress.completedAt || null,
    score: progress.score,
    wrongGuesses: progress.wrongGuesses,
    totalClues: clues.length,
    minimumClues: story.minimumClues,
    culpritCount: story.culprits.length,

    scenes: story.scenes.map((scene) => ({
      key: scene.key,
      name: scene.name,
      image: scene.image,
      text: scene.text,
      hint: hints.includes(scene.key) ? scene.hint : "",
      spots: [
        ...clues
          .filter((clue) => clue.scene === scene.key)
          .map((clue) => ({
            key: clue.key,
            x: clue.x,
            y: clue.y,
            done: found.includes(clue.key),
          })),
        ...story.puzzles
          .filter((puzzle) => puzzle.scene === scene.key)
          .map((puzzle) => ({
            key: puzzle.key,
            x: puzzle.x,
            y: puzzle.y,
            done: solved.includes(puzzle.key),
            isPuzzle: true,
          })),
      ],
    })),

    clues: clues
      .filter((clue) => found.includes(clue.key))
      .map((clue) => ({
        key: clue.key,
        title: clue.title,
        description: clue.description,
        type: clue.type,
        image: clue.image,
      })),

    suspects: story.suspects.map((suspect) => ({
      key: suspect.key,
      name: suspect.name,
      age: suspect.age,
      role: suspect.role,
      image: suspect.image,
      statement: suspect.statement,
      followUp: found.includes(suspect.followUp.clue)
        ? suspect.followUp.text
        : "",
    })),

    puzzles: story.puzzles
      .filter(
        (puzzle) => !puzzle.needsClue || found.includes(puzzle.needsClue)
      )
      .map((puzzle) => ({
        key: puzzle.key,
        title: puzzle.title,
        question: puzzle.question,
        solved: solved.includes(puzzle.key),
        hint: hints.includes(puzzle.key) ? puzzle.hint : "",
      })),
    totalPuzzles: story.puzzles.length,

    ending: completed ? story.ending : [],
    culprits: completed ? story.culprits : [],
  };
}

// A short helper for error answers
export function gameError(message, status) {
  return Response.json({ message }, { status });
}
