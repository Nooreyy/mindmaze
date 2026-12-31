import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import User from "@/models/User";

const roles = ["user", "worker", "admin"];

// Update: change the role of one user
export async function PATCH(request, { params }) {
  try {
    const admin = await getCurrentUser();
    if (admin?.role !== "admin") {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }

    const { id } = await params;
    const { role } = await request.json();

    if (!roles.includes(role)) {
      return Response.json({ message: "Unknown role" }, { status: 400 });
    }
    if (id === admin.id) {
      return Response.json(
        { message: "You cannot change your own role" },
        { status: 400 }
      );
    }

    await connectDB();
    const user = await User.findByIdAndUpdate(id, { role });
    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }

    return Response.json({ message: `${user.name} is now ${role}` });
  } catch (error) {
    console.error("Change role error:", error.message);
    return Response.json({ message: "Could not change role" }, { status: 500 });
  }
}
