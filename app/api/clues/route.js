import { getCase } from "@/data/cases";
import { canManageClues, isStoryClue, readClueForm } from "@/lib/clues";
import { getClues } from "@/lib/game";
import Clue from "@/models/Clue";

// Read: get all clues of one chapter, for example /api/clues?chapter=1
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const chapterNumber = Number(searchParams.get("chapter"));
    if (!(await canManageClues(chapterNumber))) {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }
    if (!getCase(chapterNumber)) {
      return Response.json({ message: "Chapter not found" }, { status: 404 });
    }

    const clues = await getClues(chapterNumber);
    return Response.json({
      clues: clues.map((clue) => ({
        ...clue.toObject(),
        isStoryClue: isStoryClue(clue),
      })),
    });
  } catch (error) {
    console.error("Get clues error:", error.message);
    return Response.json({ message: "Could not load clues" }, { status: 500 });
  }
}

// Create: add a new clue
export async function POST(request) {
  try {
    const body = await request.json();
    const chapterNumber = Number(body.chapterNumber);
    if (!(await canManageClues(chapterNumber))) {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }
    if (!getCase(chapterNumber)) {
      return Response.json({ message: "Chapter not found" }, { status: 404 });
    }

    const { values, errors } = readClueForm(body, chapterNumber);
    if (Object.keys(errors).length > 0) {
      return Response.json({ errors }, { status: 400 });
    }

    // Make sure the story clues are saved before we add a new one
    await getClues(chapterNumber);
    await Clue.create({ ...values, chapterNumber, key: `clue-${Date.now()}` });

    return Response.json({ message: "Clue added" }, { status: 201 });
  } catch (error) {
    console.error("Add clue error:", error.message);
    return Response.json({ message: "Could not add the clue" }, { status: 500 });
  }
}
