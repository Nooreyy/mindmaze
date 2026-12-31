"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function UserManager({ currentUserId, chapters }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState(""); // id of the user to confirm

  // Load all users once, when the page opens
  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch("/api/admin/users");
        const data = await response.json();
        if (response.ok) setUsers(data.users);
        else setMessage(data.message);
      } catch {
        setMessage("Could not load users");
      }
      setLoading(false);
    }

    loadUsers();
  }, []);

  // "changes" is { role } or { assignedChapters }
  async function updateUser(id, changes) {
    setMessage("");
    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      });
      const data = await response.json();
      setMessage(data.message);

      if (response.ok) {
        setUsers((old) =>
          old.map((user) => (user._id === id ? { ...user, ...data.user } : user))
        );
      }
    } catch {
      setMessage("Could not update user");
    }
  }

  async function deleteUser(id) {
    setMessage("");
    setDeleting("");
    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      setMessage(data.message);
      if (response.ok) setUsers((old) => old.filter((user) => user._id !== id));
    } catch {
      setMessage("Could not delete user");
    }
  }

  // Add the chapter if it is not assigned, remove it if it is
  function toggleChapter(user, number) {
    const assigned = user.assignedChapters || [];
    const assignedChapters = assigned.includes(number)
      ? assigned.filter((item) => item !== number)
      : [...assigned, number];
    updateUser(user._id, { assignedChapters });
  }

  const text = search.toLowerCase();
  const visibleUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(text) ||
      user.email.toLowerCase().includes(text) ||
      user.role.includes(text)
  );

  return (
    <section className="mt-10 rounded-2xl border border-gold/15 bg-panel/60 p-6">
      <h2 className="mb-6 text-2xl">Users ({users.length})</h2>

      <Input
        label="Search by name, email or role"
        name="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p role="status" className="mt-4 min-h-6 text-gold">
        {loading ? "Loading users..." : message}
      </p>

      <ul className="mt-2 divide-y divide-gold/15">
        {visibleUsers.map((user) => (
          <li
            key={user._id}
            className="flex flex-col justify-between gap-4 py-5 md:flex-row md:items-center"
          >
            <div className="min-w-0">
              <p>{user.name}</p>
              <p className="truncate text-sm text-muted">{user.email}</p>

              {user.role === "worker" && (
                <div className="mt-3 flex flex-wrap gap-4">
                  {chapters.map((chapter) => (
                    <label
                      key={chapter.number}
                      className="flex cursor-pointer items-center gap-2 text-sm text-gold"
                    >
                      <input
                        type="checkbox"
                        className="size-4 accent-gold"
                        checked={(user.assignedChapters || []).includes(
                          chapter.number
                        )}
                        onChange={() => toggleChapter(user, chapter.number)}
                      />
                      Chapter {chapter.number}
                    </label>
                  ))}
                </div>
              )}
            </div>

            {user._id === currentUserId ? (
              <p className="text-muted">You (admin)</p>
            ) : deleting === user._id ? (
              <div className="flex items-center gap-3">
                <span>Delete this user?</span>
                <Button onClick={() => deleteUser(user._id)}>Yes</Button>
                <Button variant="outline" onClick={() => setDeleting("")}>
                  No
                </Button>
              </div>
            ) : (
              <div className="flex gap-3">
                <select
                  aria-label={`Role of ${user.name}`}
                  value={user.role}
                  onChange={(event) =>
                    updateUser(user._id, { role: event.target.value })
                  }
                  className="rounded-lg border border-gold/30 bg-ink px-4 py-2 text-ivory"
                >
                  <option value="user">User</option>
                  <option value="worker">Worker</option>
                  <option value="admin">Admin</option>
                </select>
                <Button onClick={() => setDeleting(user._id)}>Delete</Button>
              </div>
            )}
          </li>
        ))}
      </ul>

      {!loading && visibleUsers.length === 0 && (
        <p className="py-4 text-muted">No users found.</p>
      )}
    </section>
  );
}
