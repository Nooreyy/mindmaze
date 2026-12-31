"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ImageUpload from "@/components/ui/ImageUpload";
import Input from "@/components/ui/Input";
import { validateName } from "@/lib/validation";

export default function ProfileCard({ user, rank }) {
  const [avatar, setAvatar] = useState(user.avatarUrl);
  const [name, setName] = useState(user.name);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const problem = validateName(name);
    setError(problem);
    setMessage("");
    if (problem) return;

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await response.json();
      if (response.ok) setMessage(data.message);
      else setError(data.message);
    } catch {
      setError("Could not save");
    }
  }

  return (
    <section className="grid items-center gap-8 rounded-2xl border border-gold/30 bg-panel/60 p-6 shadow-[0_0_40px] shadow-gold/10 sm:p-8 md:grid-cols-[auto_1fr]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative grid size-36 place-items-center overflow-hidden rounded-full border-2 border-gold bg-ink shadow-[0_0_30px] shadow-gold/30">
          {avatar ? (
            <Image
              src={avatar}
              alt="Your profile picture"
              fill
              sizes="144px"
              className="object-cover"
            />
          ) : (
            <span className="font-heading text-6xl text-gold">
              {user.name[0].toUpperCase()}
            </span>
          )}
        </div>
        <ImageUpload
          action="/api/profile/avatar"
          label="Change picture"
          onUpload={setAvatar}
        />
      </div>

      <div>
        <p className="text-2xl text-gold">{rank}</p>
        <p className="mt-1 text-muted">
          {user.totalScore} points, {user.email}
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 flex max-w-md flex-col gap-4"
        >
          <Input
            label="Your name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={error}
          />
          <div className="flex items-center gap-4">
            <Button type="submit" variant="gold">
              Save Name
            </Button>
            <p role="status" className="text-gold">
              {message}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
