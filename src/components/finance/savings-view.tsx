"use client";

import { useState } from "react";
import type { SavingsGoalItem } from "./types";

export function SavingsView({ initialGoals }: { initialGoals: SavingsGoalItem[] }) {
  const [goals, setGoals] = useState(initialGoals);
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/finance/savings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          targetAmount: Number(targetAmount),
          currentAmount: Number(currentAmount || 0),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { savingsGoals: SavingsGoalItem[] };
        setGoals(data.savingsGoals);
        setTitle("");
        setTargetAmount("");
        setCurrentAmount("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleContribute(id: string, delta: number) {
    const res = await fetch(`/api/finance/savings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ delta }),
    });
    if (res.ok) {
      const data = (await res.json()) as { savingsGoals: SavingsGoalItem[] };
      setGoals(data.savingsGoals);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/finance/savings/${id}`, { method: "DELETE" });
    if (res.ok) setGoals((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Finance • Savings goals
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Targets & reserves
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-[1fr_10rem_10rem_auto]">
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Goal title"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          type="number"
          min="1"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
          placeholder="Target ($)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          type="number"
          min="0"
          value={currentAmount}
          onChange={(e) => setCurrentAmount(e.target.value)}
          placeholder="Initial ($)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Adding..." : "Add goal"}
        </button>
      </form>

      <div className="mt-5 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] md:grid-cols-2">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
          return (
            <div key={g.id} className="bg-white p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-base font-semibold text-[#161616]">{g.title}</p>
                  <p className="mt-1 font-mono text-xs text-[#525252]">
                    ${g.currentAmount.toLocaleString()} / ${g.targetAmount.toLocaleString()} ({pct}%)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(g.id)}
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
                  onClick={() => void handleContribute(g.id, 100)}
                  className="bg-[#0F62FE] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0353E9]"
                >
                  + $100
                </button>
                <button
                  type="button"
                  onClick={() => void handleContribute(g.id, 500)}
                  className="border border-[#161616] px-3 py-1.5 text-xs font-medium text-[#161616] hover:bg-[#E8E8E8]"
                >
                  + $500
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
