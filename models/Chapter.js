import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
    image: { type: String, required: true },
    difficulty: { type: String, default: "Easy" },
    status: { type: String, enum: ["live", "soon"], default: "soon" },
  },
  { timestamps: true }
);

export default mongoose.models.Chapter ||
  mongoose.model("Chapter", chapterSchema);
