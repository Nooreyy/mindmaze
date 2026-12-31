"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "How to Play" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  // Ask the server who is logged in, every time the page changes
  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setOpen(false);
    router.push("/login");
  }

  const allLinks = [...links];
  if (!user) allLinks.push({ href: "/login", label: "Login" });
  if (user) allLinks.push({ href: "/dashboard", label: "Dashboard" });
  if (user) allLinks.push({ href: "/profile", label: "Profile" });
  if (user?.role === "worker") allLinks.push({ href: "/worker", label: "Worker" });
  if (user?.role === "admin") allLinks.push({ href: "/admin", label: "Admin" });

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-4">
        <Link href="/" className="font-heading text-2xl text-gold">
          MindMaze
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="rounded border border-gold/40 px-3 py-1 text-gold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <div
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:pt-0`}
        >
          {allLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="transition hover:text-gold hover:drop-shadow-[0_0_8px_rgba(201,163,92,0.7)]"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <Button href="/register" onClick={() => setOpen(false)}>
              Register
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
}
