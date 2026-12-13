"use client";

import { useState } from "react";
import type { GymNutritionItem } from "./types";

export function NutritionView({
  initialLogs,
  proteinTargetG,
}: {
  initialLogs: GymNutritionItem[];
  proteinTargetG: number;
}) {
  const [logs, setLogs] = useState(initialLogs);
  const [mealName, setMealName] = useState("");
  const [calories, setCalories] = useState("");
  const [proteinG, setProteinG] = useState("");
  const [carbsG, setCarbsG] = useState("");
  const [busy, setBusy] = useState(false);

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayMeals = logs.filter((m) => m.loggedOn === todayStr);
  const todayCalories = todayMeals.reduce((s, m) => s + m.calories, 0);
  const todayProtein = todayMeals.reduce((s, m) => s + m.proteinG, 0);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/gym/nutrition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mealName,
          calories: Number(calories),
          proteinG: Number(proteinG),
          carbsG: Number(carbsG || 0),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { nutritionLogs: GymNutritionItem[] };
        setLogs(data.nutritionLogs);
        setMealName("");
        setCalories("");
        setProteinG("");
        setCarbsG("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/gym/nutrition/${id}`, { method: "DELETE" });
    if (res.ok) setLogs((prev) => prev.filter((m) => m.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Gym • Nutrition
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Today: {todayCalories} kcal • {todayProtein}g / {proteinTargetG}g protein
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_7rem_7rem_7rem_auto]">
        <input
          required
          value={mealName}
          onChange={(e) => setMealName(e.target.value)}
          placeholder="Meal (e.g. Whey Shake)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          type="number"
          min="0"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          placeholder="kcal"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <input
          required
          type="number"
          min="0"
          value={proteinG}
          onChange={(e) => setProteinG(e.target.value)}
          placeholder="Protein (g)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <input
          type="number"
          min="0"
          value={carbsG}
          onChange={(e) => setCarbsG(e.target.value)}
          placeholder="Carbs (g)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Logging..." : "Log meal"}
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-white">
        {logs.map((m) => (
          <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm font-semibold text-[#161616]">{m.mealName}</p>
              <p className="font-mono text-xs text-[#525252]">
                {m.loggedOn} • {m.calories} kcal • P: {m.proteinG}g • C: {m.carbsG}g
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleDelete(m.id)}
              className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
