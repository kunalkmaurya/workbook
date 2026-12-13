"use client";

import { useState } from "react";
import type { GymWorkoutItem } from "./types";

export function WorkoutsView({ initialWorkouts }: { initialWorkouts: GymWorkoutItem[] }) {
  const [workouts, setWorkouts] = useState(initialWorkouts);
  const [exerciseName, setExerciseName] = useState("");
  const [muscleGroup, setMuscleGroup] = useState("Upper");
  const [setsReps, setSetsReps] = useState("4 x 8");
  const [loadKg, setLoadKg] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/gym/workouts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseName,
          muscleGroup,
          setsReps,
          loadKg: Number(loadKg || 0),
          dayLabel: `Today • ${muscleGroup}`,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { workouts: GymWorkoutItem[] };
        setWorkouts(data.workouts);
        setExerciseName("");
        setLoadKg("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleToggle(id: string, done: boolean) {
    const res = await fetch(`/api/gym/workouts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !done }),
    });
    if (res.ok) {
      const data = (await res.json()) as { workouts: GymWorkoutItem[] };
      setWorkouts(data.workouts);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/gym/workouts/${id}`, { method: "DELETE" });
    if (res.ok) setWorkouts((prev) => prev.filter((w) => w.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Gym • Workouts
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Session & exercise log
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_8rem_7rem_7rem_auto]">
        <input
          required
          value={exerciseName}
          onChange={(e) => setExerciseName(e.target.value)}
          placeholder="Exercise (e.g. Pull Ups)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          value={muscleGroup}
          onChange={(e) => setMuscleGroup(e.target.value)}
          placeholder="Muscle"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none"
        />
        <input
          required
          value={setsReps}
          onChange={(e) => setSetsReps(e.target.value)}
          placeholder="4 x 8"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <input
          type="number"
          min="0"
          step="0.5"
          value={loadKg}
          onChange={(e) => setLoadKg(e.target.value)}
          placeholder="kg"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Adding..." : "Add"}
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-white">
        {workouts.map((w) => (
          <div key={w.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className={`text-sm font-semibold ${w.done ? "line-through text-[#525252]" : "text-[#161616]"}`}>
                {w.exerciseName}
              </p>
              <p className="font-mono text-xs text-[#525252]">
                {w.dayLabel} • {w.setsReps} • {w.loadKg} kg
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleToggle(w.id, w.done)}
                className={`px-3 py-1 text-xs font-medium ${
                  w.done ? "bg-[#DEFBE6] text-[#0E6027]" : "bg-[#0F62FE] text-white hover:bg-[#0353E9]"
                }`}
              >
                {w.done ? "Completed" : "Mark done"}
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(w.id)}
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
