import { redirect } from "next/navigation";
import AuthSlideshow from "@/components/layout/AuthSlideshow";
import { getVisitor } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AuthLayout({ children }) {
  // Already logged in, so there is no need for these pages
  const user = await getVisitor();
  if (user) redirect("/dashboard");

  return (
    <main className="relative flex min-h-[88vh] items-center">
      <AuthSlideshow />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2">
        <div className="hidden lg:block">
          <h2 className="text-5xl leading-tight text-ivory drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            The truth is hidden in the smallest details.
          </h2>
        </div>

        <section className="mx-auto w-full max-w-md rounded-2xl border border-gold/30 bg-ink/70 p-6 shadow-[0_0_50px] shadow-gold/15 backdrop-blur-md sm:p-8">
          {children}
        </section>
      </div>
    </main>
  );
}
