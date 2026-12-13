"use client";

import { useState } from "react";
import type { BudgetItem } from "./types";

export function BudgetsView({ initialBudgets }: { initialBudgets: BudgetItem[] }) {
  const [budgets, setBudgets] = useState(initialBudgets);
  const [category, setCategory] = useState("");
  const [monthlyLimit, setMonthlyLimit] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/finance/budgets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, monthlyLimit: Number(monthlyLimit) }),
      });
      if (res.ok) {
        const data = (await res.json()) as { budgets: BudgetItem[] };
        setBudgets(data.budgets);
        setCategory("");
        setMonthlyLimit("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/finance/budgets/${id}`, { method: "DELETE" });
    if (res.ok) setBudgets((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Finance • Budgets
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Monthly category limits
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-[1fr_12rem_auto]">
        <input
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category (e.g. Travel)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          type="number"
          min="0"
          step="1"
          value={monthlyLimit}
          onChange={(e) => setMonthlyLimit(e.target.value)}
          placeholder="Monthly limit ($)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9] disabled:opacity-60"
        >
          {busy ? "Saving..." : "Save budget"}
        </button>
      </form>

      <div className="mt-5 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] md:grid-cols-2">
        {budgets.map((b) => {
          const pct = b.monthlyLimit > 0 ? Math.min(100, Math.round((b.spent / b.monthlyLimit) * 100)) : 0;
          const isHigh = pct >= 85;
          return (
            <div key={b.id} className="bg-white p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-base font-semibold text-[#161616]">{b.category}</p>
                  <p className="mt-1 font-mono text-xs text-[#525252]">
                    ${b.spent.toFixed(0)} spent of ${b.monthlyLimit.toFixed(0)} ({pct}%)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(b.id)}
                  className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
                >
                  Delete
                </button>
              </div>
              <div className="mt-4 h-2 w-full bg-[#E0E0E0]">
                <div
                  className={`h-2 ${isHigh ? "bg-[#DA1E28]" : "bg-[#0F62FE]"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
