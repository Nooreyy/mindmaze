import { getChaptersForUser } from "@/lib/chapters";
import { getCurrentUser } from "@/lib/session";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return Response.json({ message: "Please log in" }, { status: 401 });
    }

    const chapters = await getChaptersForUser(user.id);
    return Response.json({ chapters });
  } catch (error) {
    console.error("Get chapters error:", error.message);
    return Response.json(
      { message: "Could not load chapters" },
      { status: 500 }
    );
  }
}
