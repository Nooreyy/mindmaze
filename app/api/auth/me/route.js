import { getCurrentUser } from "@/lib/session";

export async function GET() {
  try {
    const user = await getCurrentUser();
    return Response.json({ user });
  } catch (error) {
    console.error("Current user error:", error.message);
    return Response.json({ user: null }, { status: 500 });
  }
}
