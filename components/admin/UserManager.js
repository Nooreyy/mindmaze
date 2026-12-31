"use client";

import { useEffect, useState } from "react";
import Input from "@/components/ui/Input";

export default function UserManager({ currentUserId }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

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

  async function changeRole(id, role) {
    setMessage("");
    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const data = await response.json();
      setMessage(data.message);

      if (response.ok) {
        setUsers((old) =>
          old.map((user) => (user._id === id ? { ...user, role } : user))
        );
      }
    } catch {
      setMessage("Could not change role");
    }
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
            className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <p>{user.name}</p>
              <p className="truncate text-sm text-muted">{user.email}</p>
            </div>
            <select
              aria-label={`Role of ${user.name}`}
              value={user.role}
              disabled={user._id === currentUserId}
              onChange={(event) => changeRole(user._id, event.target.value)}
              className="rounded-lg border border-gold/30 bg-ink px-4 py-2 text-ivory disabled:opacity-50"
            >
              <option value="user">User</option>
              <option value="worker">Worker</option>
              <option value="admin">Admin</option>
            </select>
          </li>
        ))}
      </ul>

      {!loading && visibleUsers.length === 0 && (
        <p className="py-4 text-muted">No users found.</p>
      )}
    </section>
  );
}
