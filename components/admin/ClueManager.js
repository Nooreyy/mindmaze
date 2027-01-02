"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ClueForm from "@/components/admin/ClueForm";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function ClueManager({ chapters }) {
  const [chapterNumber, setChapterNumber] = useState(chapters[0].number);
  const [clues, setClues] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(null); // null, "new" or a clue
  const [deleting, setDeleting] = useState(""); // id of the clue to confirm

  // Remembers which chapter is open now
  const openChapter = useRef(chapterNumber);

  const chapter = chapters.find((item) => item.number === chapterNumber);

  // Read
  const loadClues = useCallback(async () => {
    try {
      const response = await fetch(`/api/clues?chapter=${chapterNumber}`);
      const data = await response.json();
      // A slow answer for an older chapter is ignored
      if (openChapter.current !== chapterNumber) return;
      if (response.ok) setClues(data.clues);
      else setMessage(data.message);
    } catch {
      setMessage("Could not load clues");
    }
    setLoading(false);
  }, [chapterNumber]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadClues();
  }, [loadClues]);

  // Create and Update. Returns the errors for the form.
  async function handleSave(values) {
    const isNew = editing === "new";
    try {
      const response = await fetch(
        isNew ? "/api/clues" : `/api/clues/${editing._id}`,
        {
          method: isNew ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, chapterNumber }),
        }
      );
      const data = await response.json();
      setMessage(data.message || "");
      if (!response.ok) return data.errors || {};

      setEditing(null);
      await loadClues();
    } catch {
      setMessage("Could not save the clue");
    }
    return {};
  }

  // Delete
  async function handleDelete(id) {
    setDeleting("");
    try {
      const response = await fetch(`/api/clues/${id}`, { method: "DELETE" });
      const data = await response.json();
      setMessage(data.message);
      if (response.ok) await loadClues();
    } catch {
      setMessage("Could not delete the clue");
    }
  }

  function sceneName(key) {
    const scene = chapter.scenes.find((item) => item.key === key);
    return scene ? scene.name : "Puzzle prize";
  }

  const text = search.toLowerCase();
  const visibleClues = clues.filter(
    (clue) =>
      (type === "All" || clue.type === type) &&
      (clue.title.toLowerCase().includes(text) ||
        clue.description.toLowerCase().includes(text))
  );

  return (
    <section className="mt-10">
      <div className="grid items-end gap-4 md:grid-cols-[1fr_1fr_auto_auto]">
        <Input
          as="select"
          label="Chapter"
          name="chapter"
          value={chapterNumber}
          onChange={(event) => {
            const number = Number(event.target.value);
            openChapter.current = number;
            setChapterNumber(number);
            setEditing(null);
            setLoading(true);
          }}
        >
          {chapters.map((item) => (
            <option key={item.number} value={item.number}>
              {item.number}. {item.title}
            </option>
          ))}
        </Input>
        <Input
          label="Search clues"
          name="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Input
          as="select"
          label="Filter by type"
          name="filter"
          value={type}
          onChange={(event) => setType(event.target.value)}
        >
          <option>All</option>
          <option>Object</option>
          <option>Document</option>
        </Input>
        <Button variant="gold" onClick={() => setEditing("new")}>
          + Add Clue
        </Button>
      </div>

      {/* The key gives a fresh form for every clue */}
      {editing && (
        <ClueForm
          key={editing === "new" ? "new" : editing._id}
          clue={editing === "new" ? null : editing}
          chapter={chapter}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      <p role="status" className="mt-6 min-h-6 text-gold">
        {loading ? "Loading clues..." : message}
      </p>

      <ul className="mt-2 divide-y divide-gold/15 rounded-2xl border border-gold/15 bg-panel/60 px-6">
        {visibleClues.map((clue) => (
          <li
            key={clue._id}
            className="flex flex-col justify-between gap-4 py-5 md:flex-row md:items-center"
          >
            <div>
              <h3 className="text-xl">{clue.title}</h3>
              <p className="text-sm text-gold">
                {sceneName(clue.scene)}, {clue.type}
              </p>
              <p className="mt-1 text-muted">{clue.description}</p>
            </div>

            {deleting === clue._id ? (
              <div className="flex shrink-0 items-center gap-3">
                <span>Delete it?</span>
                <Button onClick={() => handleDelete(clue._id)}>Yes</Button>
                <Button variant="outline" onClick={() => setDeleting("")}>
                  No
                </Button>
              </div>
            ) : (
              <div className="flex shrink-0 gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditing(clue);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Edit
                </Button>
                {!clue.isStoryClue && (
                  <Button onClick={() => setDeleting(clue._id)}>Delete</Button>
                )}
              </div>
            )}
          </li>
        ))}
        {!loading && visibleClues.length === 0 && (
          <li className="py-8 text-center text-muted">No clues found.</li>
        )}
      </ul>
    </section>
  );
}
