import mongoose from "mongoose";

const clueSchema = new mongoose.Schema(
  {
    chapterNumber: { type: Number, required: true },
    key: { type: String, required: true },
    scene: { type: String, default: "" },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    type: { type: String, default: "Object" },
    image: { type: String, default: "" },
    x: { type: Number, min: 0, max: 100, default: 50 },
    y: { type: Number, min: 0, max: 100, default: 50 },
  },
  { timestamps: true }
);

clueSchema.index({ chapterNumber: 1, key: 1 }, { unique: true });

export default mongoose.models.Clue || mongoose.model("Clue", clueSchema);
