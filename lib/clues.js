import { getCase } from "@/data/cases";
import { getCurrentUser } from "@/lib/session";
import { validateClue } from "@/lib/validation";

// Only an admin can manage clues
export async function canManageClues() {
  const user = await getCurrentUser();
  return user?.role === "admin";
}

// Clues from the original story are needed by the puzzles and suspects
export function isStoryClue(clue) {
  const story = getCase(clue.chapterNumber);
  return Boolean(story?.clues.some((item) => item.key === clue.key));
}

// Takes only the fields we need from the form, and checks them.
// A clue with no scene is a prize for a puzzle.
export function readClueForm(body, chapterNumber, isPrize = false) {
  const values = {
    title: String(body.title || "").trim(),
    description: String(body.description || "").trim(),
    type: String(body.type || ""),
  };
  const errors = validateClue(values);

  if (!isPrize) {
    values.scene = String(body.scene || "");
    values.x = Number(body.x);
    values.y = Number(body.y);

    const scenes = getCase(chapterNumber).scenes;
    if (!scenes.some((scene) => scene.key === values.scene)) {
      errors.scene = "Please choose a scene";
    }
    if (!(values.x >= 0 && values.x <= 100 && values.y >= 0 && values.y <= 100)) {
      errors.scene = "Please click inside the picture";
    }
  }

  return { values, errors };
}
