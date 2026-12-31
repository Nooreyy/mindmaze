import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-navy">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted md:flex-row">
        <p>© 2027 MindMaze. Every clue tells a story.</p>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <Link href="/about" className="hover:text-gold">
            How to Play
          </Link>
          <Link href="/dashboard" className="hover:text-gold">
            Case Files
          </Link>
        </div>
      </div>
    </footer>
  );
}
