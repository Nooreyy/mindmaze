"use client";

import { useState } from "react";
import { validateImage } from "@/lib/validation";

// Sends the chosen picture to "action", then gives the new link to "onUpload"
export default function ImageUpload({
  action,
  onUpload,
  label = "Choose a picture",
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;

    const problem = validateImage(file);
    setError(problem);
    if (problem) {
      input.value = "";
      return;
    }

    setUploading(true);
    try {
      // FormData is used to send files
      const form = new FormData();
      form.append("image", file);

      const response = await fetch(action, { method: "POST", body: form });
      const data = await response.json();
      if (response.ok) onUpload(data.url);
      else setError(data.message);
    } catch {
      setError("Could not upload the picture");
    }
    input.value = "";
    setUploading(false);
  }

  return (
    <div>
      <label className="inline-block cursor-pointer rounded-lg border border-gold/50 px-5 py-2 text-gold transition focus-within:outline-2 focus-within:outline-gold hover:bg-gold/10 hover:shadow-[0_0_24px] hover:shadow-gold/30">
        {uploading ? "Uploading..." : label}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={uploading}
          onChange={handleChange}
          className="sr-only"
        />
      </label>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
