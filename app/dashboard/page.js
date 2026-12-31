import { redirect } from "next/navigation";
import Card from "@/components/ui/Card";
import { getCurrentUser } from "@/lib/session";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16">
      <h1 className="text-4xl text-gold">Welcome, {user.name}</h1>
      <Card className="mt-8 max-w-md space-y-2">
        <p>Email: {user.email}</p>
        <p>Role: {user.role}</p>
        <p>Total score: {user.totalScore}</p>
      </Card>
    </main>
  );
}
