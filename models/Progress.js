import mongoose from "mongoose";

// One record for each user in each chapter
const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    chapterNumber: { type: Number, required: true },
    status: {
      type: String,
      enum: ["started", "completed"],
      default: "started",
    },
    foundClues: { type: [String], default: [] },
    solvedPuzzles: { type: [String], default: [] },
    hintsUsed: { type: [String], default: [] },
    wrongGuesses: { type: Number, default: 0 },
    score: { type: Number, default: 0 },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

progressSchema.index({ userId: 1, chapterNumber: 1 }, { unique: true });

export default mongoose.models.Progress ||
  mongoose.model("Progress", progressSchema);
