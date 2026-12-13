"use client";

import { useState } from "react";
import type { SubscriptionItem } from "./types";

export function SubscriptionsView({ initialSubscriptions }: { initialSubscriptions: SubscriptionItem[] }) {
  const [subs, setSubs] = useState(initialSubscriptions);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [busy, setBusy] = useState(false);

  const activeMonthly = subs
    .filter((s) => s.status === "active")
    .reduce((sum, s) => sum + (s.billingCycle === "yearly" ? s.amount / 12 : s.amount), 0);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/finance/subscriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, amount: Number(amount), billingCycle }),
      });
      if (res.ok) {
        const data = (await res.json()) as { subscriptions: SubscriptionItem[] };
        setSubs(data.subscriptions);
        setName("");
        setAmount("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleStatus(id: string, status: SubscriptionItem["status"]) {
    const res = await fetch(`/api/finance/subscriptions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = (await res.json()) as { subscriptions: SubscriptionItem[] };
      setSubs(data.subscriptions);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/finance/subscriptions/${id}`, { method: "DELETE" });
    if (res.ok) setSubs((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E0E0E0] pb-5">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Finance • Subscriptions
          </span>
          <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
            Recurring services (${activeMonthly.toFixed(0)}/mo active)
          </h1>
        </div>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-[1fr_9rem_9rem_auto]">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Service name"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Cost ($)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <select
          value={billingCycle}
          onChange={(e) => setBillingCycle(e.target.value as "monthly" | "yearly")}
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none"
        >
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Adding..." : "Add"}
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-white">
        {subs.map((s) => (
          <div key={s.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div>
              <p className="text-sm font-semibold text-[#161616]">{s.name}</p>
              <p className="font-mono text-xs text-[#525252]">
                ${s.amount.toFixed(2)} / {s.billingCycle} • Next: {s.nextBillingDate}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={s.status}
                onChange={(e) => void handleStatus(s.id, e.target.value as SubscriptionItem["status"])}
                className="h-8 border-b border-[#8D8D8D] bg-[#F4F4F4] px-2.5 text-xs font-medium"
              >
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <button
                type="button"
                onClick={() => void handleDelete(s.id)}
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
