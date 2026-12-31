import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { getChaptersForUser } from "@/lib/chapters";
import { getCurrentUser } from "@/lib/session";

export default async function ChapterPage({ params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const chapters = await getChaptersForUser(user.id);
  const chapter = chapters.find((item) => item.number === Number(id));

  if (!chapter) notFound();

  // Nobody can open a locked chapter by typing its URL
  const isOpen = chapter.state === "unlocked" || chapter.state === "completed";
  if (!isOpen) redirect("/dashboard");

  return (
    <main className="relative flex min-h-[88vh] items-center overflow-hidden">
      <Image
        src={chapter.image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/70 to-ink/20" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-20">
        <p className="text-gold">Chapter {chapter.number}</p>
        <h1 className="mt-2 max-w-2xl text-5xl md:text-7xl">{chapter.title}</h1>
        <p className="mt-6 max-w-lg text-lg text-ivory/80">{chapter.summary}</p>
        <p className="mt-4 mb-8 text-muted">
          Difficulty: {chapter.difficulty}. The investigation opens soon.
        </p>
        <Button href="/dashboard" variant="outline">
          Back to Case Files
        </Button>
      </div>
    </main>
  );
}
