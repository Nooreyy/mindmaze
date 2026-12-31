import { v2 as cloudinary } from "cloudinary";
import { validateImage } from "@/lib/validation";

// Sends a picture to Cloudinary. Returns { url } or { error }.
// Cloudinary reads its keys from CLOUDINARY_URL by itself.
export async function uploadImage(file, folder) {
  const error = validateImage(file);
  if (error) return { error };

  // Turn the file into text, because Cloudinary accepts it in this form
  const bytes = Buffer.from(await file.arrayBuffer());
  const dataUrl = `data:${file.type};base64,${bytes.toString("base64")}`;

  const result = await cloudinary.uploader.upload(dataUrl, {
    folder: `mindmaze/${folder}`,
    resource_type: "image",
    // Big pictures become smaller, small pictures stay the same
    transformation: { width: 1200, height: 1200, crop: "limit" },
  });

  return { url: result.secure_url };
}
