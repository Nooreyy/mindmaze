import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();
    const users = await User.countDocuments();

    return Response.json({ database: "connected", users });
  } catch (error) {
    console.error("Database error:", error.message);

    return Response.json({ database: "not connected" }, { status: 500 });
  }
}