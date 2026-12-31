import { getCurrentUser } from "@/lib/session";
import { validateName } from "@/lib/validation";
import User from "@/models/User";

// Change your own name
export async function PATCH(request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return Response.json({ message: "Please log in" }, { status: 401 });
    }

    const body = await request.json();
    const name = String(body.name || "").trim();
    const error = validateName(name);
    if (error) return Response.json({ message: error }, { status: 400 });

    await User.findByIdAndUpdate(user.id, { name });
    return Response.json({ message: "Name saved" });
  } catch (error) {
    console.error("Profile error:", error.message);
    return Response.json({ message: "Could not save" }, { status: 500 });
  }
}
