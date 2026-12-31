import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import User from "@/models/User";

// Read: get all users
export async function GET() {
  try {
    const admin = await getCurrentUser();
    if (admin?.role !== "admin") {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }

    await connectDB();
    const users = await User.find()
      .select("name email role assignedChapters createdAt")
      .sort({ createdAt: -1 });

    return Response.json({ users });
  } catch (error) {
    console.error("Get users error:", error.message);
    return Response.json({ message: "Could not load users" }, { status: 500 });
  }
}
