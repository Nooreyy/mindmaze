"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "How to Play" },
  { href: "/login", label: "Login" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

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
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="transition hover:text-gold hover:drop-shadow-[0_0_8px_rgba(201,163,92,0.7)]"
            >
              {link.label}
            </Link>
          ))}
          <Button href="/register" onClick={() => setOpen(false)}>
            Register
          </Button>
        </div>
      </nav>
    </header>
  );
}
