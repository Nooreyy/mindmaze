import { canManageClues, isStoryClue, readClueForm } from "@/lib/clues";
import { connectDB } from "@/lib/db";
import Clue from "@/models/Clue";
import Progress from "@/models/Progress";

// Update: change one clue
export async function PUT(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const clue = await Clue.findById(id);
    if (!clue) {
      return Response.json({ message: "Clue not found" }, { status: 404 });
    }
    if (!(await canManageClues(clue.chapterNumber))) {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }

    const body = await request.json();
    const { values, errors } = readClueForm(
      body,
      clue.chapterNumber,
      !clue.scene
    );
    if (Object.keys(errors).length > 0) {
      return Response.json({ errors }, { status: 400 });
    }

    await Clue.findByIdAndUpdate(id, values);
    return Response.json({ message: "Clue updated" });
  } catch (error) {
    console.error("Update clue error:", error.message);
    return Response.json(
      { message: "Could not update the clue" },
      { status: 500 }
    );
  }
}

// Delete: remove one clue
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const clue = await Clue.findById(id);
    if (!clue) {
      return Response.json({ message: "Clue not found" }, { status: 404 });
    }
    if (!(await canManageClues(clue.chapterNumber))) {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }
    if (isStoryClue(clue)) {
      return Response.json(
        { message: "The story needs this clue. You can only edit it." },
        { status: 400 }
      );
    }

    await Clue.findByIdAndDelete(id);

    // Also remove it from the saved games of the players
    await Progress.updateMany(
      { chapterNumber: clue.chapterNumber },
      { $pull: { foundClues: clue.key } }
    );

    return Response.json({ message: "Clue deleted" });
  } catch (error) {
    console.error("Delete clue error:", error.message);
    return Response.json(
      { message: "Could not delete the clue" },
      { status: 500 }
    );
  }
}
