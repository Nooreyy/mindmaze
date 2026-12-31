import { getCase } from "@/data/cases";
import { getCurrentUser } from "@/lib/session";
import Progress from "@/models/Progress";
import User from "@/models/User";

const roles = ["user", "worker", "admin"];

// Update: change the role or the assigned chapters of one user
export async function PATCH(request, { params }) {
  try {
    const admin = await getCurrentUser();
    if (admin?.role !== "admin") {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }

    const { id } = await params;
    if (id === admin.id) {
      return Response.json(
        { message: "You cannot change your own account here" },
        { status: 400 }
      );
    }

    const user = await User.findById(id);
    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }

    const { role, assignedChapters } = await request.json();

    if (role !== undefined) {
      if (!roles.includes(role)) {
        return Response.json({ message: "Unknown role" }, { status: 400 });
      }
      user.role = role;
      if (role !== "worker") user.assignedChapters = [];
    }

    if (assignedChapters !== undefined) {
      const isValid =
        Array.isArray(assignedChapters) &&
        assignedChapters.every((number) => getCase(number));
      if (!isValid || user.role !== "worker") {
        return Response.json(
          { message: "Could not assign these chapters" },
          { status: 400 }
        );
      }
      user.assignedChapters = assignedChapters;
    }

    await user.save();
    return Response.json({
      message: `${user.name} is updated`,
      user: { role: user.role, assignedChapters: user.assignedChapters },
    });
  } catch (error) {
    console.error("Update user error:", error.message);
    return Response.json({ message: "Could not update user" }, { status: 500 });
  }
}

// Delete: remove one user and their saved games
export async function DELETE(request, { params }) {
  try {
    const admin = await getCurrentUser();
    if (admin?.role !== "admin") {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }

    const { id } = await params;
    if (id === admin.id) {
      return Response.json(
        { message: "You cannot delete your own account" },
        { status: 400 }
      );
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }

    await Progress.deleteMany({ userId: id });
    return Response.json({ message: `${user.name} is deleted` });
  } catch (error) {
    console.error("Delete user error:", error.message);
    return Response.json({ message: "Could not delete user" }, { status: 500 });
  }
}
