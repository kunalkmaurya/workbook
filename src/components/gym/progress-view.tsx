"use client";

import { useState } from "react";
import type { GymProgressItem } from "./types";

export function ProgressView({ initialPrs }: { initialPrs: GymProgressItem[] }) {
  const [prs, setPrs] = useState(initialPrs);
  const [exerciseName, setExerciseName] = useState("");
  const [currentKg, setCurrentKg] = useState("");
  const [targetKg, setTargetKg] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/gym/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseName,
          currentKg: Number(currentKg),
          targetKg: Number(targetKg),
          reps: 5,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { progressPrs: GymProgressItem[] };
        setPrs(data.progressPrs);
        setExerciseName("");
        setCurrentKg("");
        setTargetKg("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleBump(id: string, deltaKg: number) {
    const res = await fetch(`/api/gym/progress/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deltaKg }),
    });
    if (res.ok) {
      const data = (await res.json()) as { progressPrs: GymProgressItem[] };
      setPrs(data.progressPrs);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/gym/progress/${id}`, { method: "DELETE" });
    if (res.ok) setPrs((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Gym • Progress
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Strength benchmarks & PR targets
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-[1fr_9rem_9rem_auto]">
        <input
          required
          value={exerciseName}
          onChange={(e) => setExerciseName(e.target.value)}
          placeholder="Lift (e.g. Deadlift)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          type="number"
          min="0"
          step="0.5"
          value={currentKg}
          onChange={(e) => setCurrentKg(e.target.value)}
          placeholder="Current (kg)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <input
          required
          type="number"
          min="1"
          step="0.5"
          value={targetKg}
          onChange={(e) => setTargetKg(e.target.value)}
          placeholder="Target (kg)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Adding..." : "Track lift"}
        </button>
      </form>

      <div className="mt-5 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] md:grid-cols-2">
        {prs.map((p) => {
          const pct = Math.min(100, Math.round((p.currentKg / p.targetKg) * 100));
          return (
            <div key={p.id} className="bg-white p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-base font-semibold text-[#161616]">{p.exerciseName}</p>
                  <p className="mt-1 font-mono text-xs text-[#525252]">
                    {p.currentKg} kg / {p.targetKg} kg ({p.reps} reps • {pct}%)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(p.id)}
                  className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
                >
                  Delete
                </button>
              </div>
              <div className="mt-4 h-2 w-full bg-[#E0E0E0]">
                <div className="h-2 bg-[#0F62FE]" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => void handleBump(p.id, 2.5)}
                  className="bg-[#0F62FE] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0353E9]"
                >
                  + 2.5 kg
                </button>
                <button
                  type="button"
                  onClick={() => void handleBump(p.id, 5)}
                  className="border border-[#161616] px-3 py-1.5 text-xs font-medium text-[#161616] hover:bg-[#E8E8E8]"
                >
                  + 5 kg
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
