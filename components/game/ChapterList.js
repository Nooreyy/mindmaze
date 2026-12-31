"use client";

import { useEffect, useState } from "react";
import ChapterCard from "@/components/game/ChapterCard";
import ProgressRing from "@/components/game/ProgressRing";
import Input from "@/components/ui/Input";

const filters = ["All", "Open", "Locked"];

export default function ChapterList() {
  const [chapters, setChapters] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadChapters() {
      try {
        const response = await fetch("/api/chapters");
        const data = await response.json();
        if (response.ok) setChapters(data.chapters);
        else setError(data.message);
      } catch {
        setError("Could not load chapters");
      }
      setLoading(false);
    }

    loadChapters();
  }, []);

  if (loading) {
    return (
      <p role="status" className="animate-pulse py-20 text-center text-gold">
        Opening the case files...
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert" className="py-20 text-center text-red-400">
        {error}
      </p>
    );
  }

  const solved = chapters.filter((item) => item.state === "completed").length;

  const visibleChapters = chapters.filter((item) => {
    const isOpen = item.state === "unlocked" || item.state === "completed";
    const matchesFilter =
      filter === "All" || (filter === "Open" ? isOpen : !isOpen);
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <section className="grid gap-6 md:grid-cols-2">
        <div className="flex items-center gap-6 rounded-2xl border border-gold/20 bg-panel/80 p-6 backdrop-blur">
          <ProgressRing done={solved} total={chapters.length} />
          <div>
            <h2 className="text-2xl text-gold">Your Progress</h2>
            <p className="mt-2 text-muted">
              {solved} of {chapters.length} cases solved
            </p>
          </div>
        </div>

        <blockquote className="grid place-items-center rounded-2xl border border-gold/20 bg-panel/80 p-6 text-center font-heading text-2xl italic backdrop-blur">
          “Everyone lies. The evidence does not.”
        </blockquote>
      </section>

      <section className="mt-14">
        <h2 className="text-4xl text-gold">Case Files</h2>

        <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="w-full md:max-w-sm">
            <Input
              label="Search cases"
              name="search"
              placeholder="Try: library"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="flex gap-3">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setFilter(name)}
                aria-pressed={filter === name}
                className={`cursor-pointer rounded-full border px-5 py-2 transition ${
                  filter === name
                    ? "border-gold bg-gold text-ink shadow-[0_0_20px] shadow-gold/40"
                    : "border-gold/30 text-muted hover:border-gold hover:text-gold"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleChapters.map((chapter) => (
            <ChapterCard key={chapter.number} chapter={chapter} />
          ))}
        </div>

        {visibleChapters.length === 0 && (
          <p className="py-16 text-center text-muted">
            No case matches your search.
          </p>
        )}
      </section>
    </>
  );
}
