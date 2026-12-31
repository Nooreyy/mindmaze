import { connectDB } from "@/lib/db";
import { chapters as firstChapters } from "@/data/chapters";
import Chapter from "@/models/Chapter";
import Progress from "@/models/Progress";

// Returns all chapters, each with a state for this user:
// "completed", "unlocked", "locked" or "soon"
export async function getChaptersForUser(userId) {
  await connectDB();

  // First time only: put the 10 chapters in the database
  if ((await Chapter.countDocuments()) === 0) {
    await Chapter.insertMany(firstChapters);
  }

  const chapters = await Chapter.find().sort({ number: 1 });
  const completed = await Progress.find({ userId, status: "completed" });
  const completedNumbers = completed.map((item) => item.chapterNumber);

  return chapters.map((chapter) => {
    let state = "locked";

    if (chapter.status === "soon") {
      state = "soon";
    } else if (completedNumbers.includes(chapter.number)) {
      state = "completed";
    } else if (
      chapter.number === 1 ||
      completedNumbers.includes(chapter.number - 1)
    ) {
      state = "unlocked";
    }

    return {
      number: chapter.number,
      title: chapter.title,
      summary: chapter.summary,
      image: chapter.image,
      difficulty: chapter.difficulty,
      state,
    };
  });
}
