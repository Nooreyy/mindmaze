import { getCurrentUser } from "@/lib/session";
import { uploadImage } from "@/lib/upload";

// Upload a picture for a clue (admin and worker only)
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (user?.role !== "admin" && user?.role !== "worker") {
      return Response.json({ message: "Not allowed" }, { status: 403 });
    }

    const form = await request.formData();
    const { url, error } = await uploadImage(form.get("image"), "clues");
    if (error) return Response.json({ message: error }, { status: 400 });

    return Response.json({ url });
  } catch (error) {
    console.error("Upload error:", error.message);
    return Response.json(
      { message: "Could not upload the picture" },
      { status: 500 }
    );
  }
}
