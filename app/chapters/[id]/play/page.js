import { redirect } from "next/navigation";
import GameBoard from "@/components/game/GameBoard";
import { getCurrentUser } from "@/lib/session";

export default async function PlayPage({ params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  return <GameBoard chapterNumber={id} />;
}
