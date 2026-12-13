"use client";

import { useState } from "react";
import type { WorkProjectItem } from "./types";

export function ProjectsView({ initialProjects }: { initialProjects: WorkProjectItem[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [name, setName] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/work/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, priority }),
      });
      if (res.ok) {
        const data = (await res.json()) as { projects: WorkProjectItem[] };
        setProjects(data.projects);
        setName("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleStatus(id: string, status: WorkProjectItem["status"]) {
    const res = await fetch(`/api/work/projects/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = (await res.json()) as { projects: WorkProjectItem[] };
      setProjects(data.projects);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/work/projects/${id}`, { method: "DELETE" });
    if (res.ok) setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Work • Projects
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Active initiatives & deliverables
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-[1fr_10rem_auto]">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Project name"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as "high" | "medium" | "low")}
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none"
        >
          <option value="high">High priority</option>
          <option value="medium">Medium priority</option>
          <option value="low">Low priority</option>
        </select>
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Creating..." : "Create project"}
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-white">
        {projects.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm font-semibold text-[#161616]">{p.name}</p>
              <p className="mt-0.5 font-mono text-xs uppercase text-[#525252]">
                Priority: {p.priority}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={p.status}
                onChange={(e) => void handleStatus(p.id, e.target.value as WorkProjectItem["status"])}
                className="h-8 border-b border-[#8D8D8D] bg-[#F4F4F4] px-2.5 text-xs font-medium"
              >
                <option value="active">Active</option>
                <option value="in_review">In Review</option>
                <option value="completed">Completed</option>
              </select>
              <button
                type="button"
                onClick={() => void handleDelete(p.id)}
                className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
