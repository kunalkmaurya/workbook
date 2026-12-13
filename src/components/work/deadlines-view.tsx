"use client";

import { useState } from "react";
import type { WorkDeadlineItem } from "./types";

export function DeadlinesView({ initialDeadlines }: { initialDeadlines: WorkDeadlineItem[] }) {
  const [deadlines, setDeadlines] = useState(initialDeadlines);
  const [title, setTitle] = useState("");
  const [projectName, setProjectName] = useState("Workbook AI Platform");
  const [dueDate, setDueDate] = useState(new Date().toISOString().slice(0, 10));
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/work/deadlines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, projectName, dueDate }),
      });
      if (res.ok) {
        const data = (await res.json()) as { deadlines: WorkDeadlineItem[] };
        setDeadlines(data.deadlines);
        setTitle("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleToggle(id: string, completed: boolean) {
    const res = await fetch(`/api/work/deadlines/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    if (res.ok) {
      const data = (await res.json()) as { deadlines: WorkDeadlineItem[] };
      setDeadlines(data.deadlines);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/work/deadlines/${id}`, { method: "DELETE" });
    if (res.ok) setDeadlines((prev) => prev.filter((d) => d.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Work • Deadlines
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Milestones & target dates
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-[1fr_11rem_10rem_auto]">
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Deliverable title"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="Project"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none"
        />
        <input
          required
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Adding..." : "Add deadline"}
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-white">
        {deadlines.map((d) => (
          <div key={d.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className={`text-sm font-semibold ${d.completed ? "line-through text-[#525252]" : "text-[#161616]"}`}>
                {d.title}
              </p>
              <p className="font-mono text-xs text-[#525252]">
                {d.projectName} • Due {d.dueDate}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleToggle(d.id, d.completed)}
                className={`px-3 py-1 text-xs font-medium ${
                  d.completed ? "bg-[#DEFBE6] text-[#0E6027]" : "bg-[#0F62FE] text-white hover:bg-[#0353E9]"
                }`}
              >
                {d.completed ? "Completed" : "Mark done"}
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(d.id)}
                className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
