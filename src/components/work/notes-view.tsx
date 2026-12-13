"use client";

import { useState } from "react";
import type { WorkNoteItem } from "./types";

export function NotesView({ initialNotes }: { initialNotes: WorkNoteItem[] }) {
  const [notes, setNotes] = useState(initialNotes);
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("Focus");
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/work/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, tag, content }),
      });
      if (res.ok) {
        const data = (await res.json()) as { notes: WorkNoteItem[] };
        setNotes(data.notes);
        setTitle("");
        setContent("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/work/notes/${id}`, { method: "DELETE" });
    if (res.ok) setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Work • Notes
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Specs, meeting briefs & focus notes
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4">
        <div className="grid gap-3 sm:grid-cols-[1fr_10rem]">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
            className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
          />
          <input
            required
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="Tag"
            className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none"
          />
        </div>
        <textarea
          required
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write note details..."
          className="border-b border-[#8D8D8D] bg-[#F4F4F4] p-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <div className="flex justify-end">
          <button
            disabled={busy}
            type="submit"
            className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
          >
            {busy ? "Saving..." : "Save note"}
          </button>
        </div>
      </form>

      <div className="mt-5 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] md:grid-cols-2">
        {notes.map((n) => (
          <div key={n.id} className="bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="bg-[#D0E2FF] px-2 py-0.5 text-[11px] font-medium text-[#0043CE]">
                  {n.tag}
                </span>
                <h2 className="mt-2 text-base font-semibold text-[#161616]">{n.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => void handleDelete(n.id)}
                className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
              >
                Delete
              </button>
            </div>
            <p className="mt-2 text-sm leading-6 text-[#525252]">{n.content}</p>
            <p className="mt-3 font-mono text-[11px] text-[#8D8D8D]">{n.createdAt}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
