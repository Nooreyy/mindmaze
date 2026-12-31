"use client";

import { useState } from "react";
import Image from "next/image";
import ImageUpload from "@/components/ui/ImageUpload";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { validateClue } from "@/lib/validation";

// One form for two jobs: "clue" is empty when we add, and filled when we edit
export default function ClueForm({ clue, chapter, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: clue?.title || "",
    description: clue?.description || "",
    type: clue?.type || "Object",
    image: clue?.image || "",
    scene: clue ? clue.scene : chapter.scenes[0].key,
    x: clue?.x ?? 50,
    y: clue?.y ?? 50,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const scene = chapter.scenes.find((item) => item.key === values.scene);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  // Turn the click into percent, so it works on every screen size
  function handlePictureClick(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = Math.round(((event.clientX - box.left) / box.width) * 100);
    const y = Math.round(((event.clientY - box.top) / box.height) * 100);
    setValues({ ...values, x, y });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validateClue(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSaving(true);
    const serverErrors = await onSave(values);
    setErrors(serverErrors);
    setSaving(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-6 grid gap-6 rounded-2xl border border-gold/40 bg-panel/60 p-6 shadow-[0_0_35px] shadow-gold/10 lg:grid-cols-2"
    >
      <div className="space-y-5">
        <h2 className="text-2xl">{clue ? "Edit Clue" : "Add New Clue"}</h2>
        <Input
          label="Title"
          name="title"
          value={values.title}
          onChange={handleChange}
          error={errors.title}
        />
        <Input
          as="textarea"
          rows={4}
          label="Description"
          name="description"
          value={values.description}
          onChange={handleChange}
          error={errors.description}
        />
        <Input
          as="select"
          label="Type"
          name="type"
          value={values.type}
          onChange={handleChange}
          error={errors.type}
        >
          <option value="Object">Object</option>
          <option value="Document">Document</option>
        </Input>

        <div>
          <p className="mb-2 text-sm text-muted">Picture (optional)</p>
          {values.image && (
            <div className="mb-3 flex items-center gap-4">
              <Image
                src={values.image}
                alt="Picture of this clue"
                width={120}
                height={80}
                className="h-20 w-30 rounded-lg border border-gold/30 object-cover"
              />
              <button
                type="button"
                onClick={() => setValues({ ...values, image: "" })}
                className="cursor-pointer text-red-400 hover:underline"
              >
                Remove
              </button>
            </div>
          )}
          <ImageUpload
            action="/api/upload"
            onUpload={(url) => setValues((old) => ({ ...old, image: url }))}
          />
          {errors.image && (
            <p className="mt-2 text-sm text-red-400">{errors.image}</p>
          )}
        </div>

        <div className="flex gap-3">
          <Button type="submit" variant="gold" disabled={saving}>
            {saving ? "Saving..." : "Save Clue"}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>

      {scene ? (
        <div className="space-y-5">
          <Input
            as="select"
            label="Scene"
            name="scene"
            value={values.scene}
            onChange={handleChange}
            error={errors.scene}
          >
            {chapter.scenes.map((item) => (
              <option key={item.key} value={item.key}>
                {item.name}
              </option>
            ))}
          </Input>
          <p className="text-sm text-muted">
            Click on the picture to choose where the clue is hidden.
          </p>
          <div
            onClick={handlePictureClick}
            className="relative aspect-video cursor-crosshair overflow-hidden rounded-xl border border-gold/30"
          >
            <Image
              src={scene.image}
              alt={scene.name}
              fill
              sizes="(min-width: 1024px) 530px, 100vw"
              className="object-cover"
            />
            <span
              style={{ left: `${values.x}%`, top: `${values.y}%` }}
              className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold bg-ink/70 text-gold shadow-[0_0_25px_6px] shadow-gold/60"
            >
              ?
            </span>
          </div>
        </div>
      ) : (
        <p className="text-muted">
          This clue is a prize for a puzzle, so it has no place in a scene.
        </p>
      )}
    </form>
  );
}
