"use client";

import { useState } from "react";
import type { TodoBucket, TodoItem, TodoPriority } from "./types";

export function TodosBucketView({
  bucket,
  heading,
  initialItems,
}: {
  bucket: TodoBucket;
  heading: string;
  initialItems: TodoItem[];
}) {
  const [items, setItems] = useState(initialItems);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TodoPriority>("medium");
  const [busy, setBusy] = useState(false);

  const visible = items.filter((i) => i.bucket === bucket);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/todos/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, bucket, priority }),
      });
      if (res.ok) {
        const data = (await res.json()) as { items: TodoItem[] };
        setItems(data.items);
        setTitle("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function updateItem(id: string, payload: { done?: boolean; bucket?: TodoBucket }) {
    const res = await fetch(`/api/todos/items/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = (await res.json()) as { items: TodoItem[] };
      setItems(data.items);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/todos/items/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Todos • {heading}
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          {heading} ({visible.filter((i) => !i.done).length} open)
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-[1fr_9rem_auto]">
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={`Add task to ${heading.toLowerCase()}...`}
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as TodoPriority)}
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Adding..." : "Add task"}
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-white">
        {visible.length === 0 ? (
          <p className="p-6 text-sm text-[#525252]">No tasks in {heading.toLowerCase()} yet.</p>
        ) : (
          visible.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className={`text-sm font-semibold ${t.done ? "line-through text-[#525252]" : "text-[#161616]"}`}>
                  {t.title}
                </p>
                <p className="font-mono text-xs uppercase text-[#525252]">
                  {t.priority} • {t.createdAt}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label="Move bucket"
                  value={t.bucket}
                  onChange={(e) => void updateItem(t.id, { bucket: e.target.value as TodoBucket })}
                  className="h-8 border-b border-[#8D8D8D] bg-[#F4F4F4] px-2 text-xs"
                >
                  <option value="today">Today</option>
                  <option value="inbox">Inbox</option>
                  <option value="errands">Errands</option>
                  <option value="home">Home</option>
                  <option value="waiting">Waiting</option>
                </select>
                <button
                  type="button"
                  onClick={() => void updateItem(t.id, { done: !t.done })}
                  className={`px-3 py-1 text-xs font-medium ${
                    t.done ? "bg-[#DEFBE6] text-[#0E6027]" : "bg-[#0F62FE] text-white hover:bg-[#0353E9]"
                  }`}
                >
                  {t.done ? "Done" : "Complete"}
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(t.id)}
                  className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
