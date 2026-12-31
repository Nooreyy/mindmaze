import { getCurrentUser } from "@/lib/session";
import { uploadImage } from "@/lib/upload";
import User from "@/models/User";

// Upload a new profile picture and save its link in the database
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return Response.json({ message: "Please log in" }, { status: 401 });
    }

    const form = await request.formData();
    const { url, error } = await uploadImage(form.get("image"), "avatars");
    if (error) return Response.json({ message: error }, { status: 400 });

    await User.findByIdAndUpdate(user.id, { avatarUrl: url });
    return Response.json({ url });
  } catch (error) {
    console.error("Avatar error:", error.message);
    return Response.json(
      { message: "Could not upload the picture" },
      { status: 500 }
    );
  }
}
