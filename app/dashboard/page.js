import { redirect } from "next/navigation";
import Image from "next/image";
import ChapterList from "@/components/game/ChapterList";
import { getRank } from "@/lib/ranks";
import { getCurrentUser } from "@/lib/session";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="relative">
      <div className="absolute inset-x-0 top-0 h-[560px]">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink/80 to-ink/10" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-24 pb-20">
        <h1 className="text-5xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] md:text-6xl">
          Hello, <span className="text-gold">{user.name}</span>
        </h1>
        <p className="mt-4 mb-24 flex flex-wrap gap-x-6 gap-y-2 text-lg">
          <span>{getRank(user.totalScore)}</span>
          <span className="text-gold">{user.totalScore} points</span>
        </p>

        <ChapterList />
      </div>
    </main>
  );
}
