"use client";

import { useState } from "react";
import type { TransactionItem } from "./types";

export function TransactionsView({ initialTransactions }: { initialTransactions: TransactionItem[] }) {
  const [items, setItems] = useState(initialTransactions);
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("Dining");
  const [busy, setBusy] = useState(false);

  const visible = items.filter((t) => (filter === "all" ? true : t.type === filter));

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/finance/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, amount: Number(amount), type, category }),
      });
      if (res.ok) {
        const data = (await res.json()) as { transactions: TransactionItem[] };
        setItems(data.transactions);
        setTitle("");
        setAmount("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/finance/transactions/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E0E0E0] pb-5">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Finance • Transactions
          </span>
          <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
            Income & expense ledger
          </h1>
        </div>
        <div className="flex border border-[#E0E0E0] bg-white">
          {(["all", "income", "expense"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 text-xs font-medium capitalize ${
                filter === tab ? "bg-[#161616] text-white" : "text-[#525252] hover:bg-[#E8E8E8]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_8rem_8rem_10rem_auto]">
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Description (e.g. Coffee)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <input
          required
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as "income" | "expense")}
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9] disabled:opacity-60"
        >
          {busy ? "Adding..." : "Add"}
        </button>
      </form>

      <div className="mt-5 overflow-x-auto border border-[#E0E0E0] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E0E0E0] bg-[#E0E0E0] text-xs font-semibold text-[#161616]">
            <tr>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E0E0E0]">
            {visible.map((tx) => (
              <tr key={tx.id} className="hover:bg-[#F4F4F4]">
                <td className="px-4 py-3 font-medium text-[#161616]">{tx.title}</td>
                <td className="px-4 py-3 text-xs text-[#525252]">{tx.category}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#525252]">{tx.occurredOn}</td>
                <td className={`px-4 py-3 text-right font-mono font-semibold ${tx.type === "income" ? "text-[#198038]" : "text-[#161616]"}`}>
                  {tx.type === "income" ? "+" : "-"}${tx.amount.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => void handleDelete(tx.id)}
                    className="border border-[#E0E0E0] px-2.5 py-1 text-xs text-[#525252] hover:border-[#DA1E28] hover:text-[#A2191F]"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
