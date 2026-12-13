"use client";

import { useState } from "react";
import type { GymRecoveryItem } from "./types";

export function RecoveryView({ initialLogs }: { initialLogs: GymRecoveryItem[] }) {
  const [logs, setLogs] = useState(initialLogs);
  const [sleepHours, setSleepHours] = useState("7.5");
  const [soreness, setSoreness] = useState("3");
  const [readinessPct, setReadinessPct] = useState("85");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/gym/recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sleepHours: Number(sleepHours),
          soreness: Number(soreness),
          readinessPct: Number(readinessPct),
          notes,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { recoveryLogs: GymRecoveryItem[] };
        setLogs(data.recoveryLogs);
        setNotes("");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/gym/recovery/${id}`, { method: "DELETE" });
    if (res.ok) setLogs((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="border-b border-[#E0E0E0] pb-5">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          Gym • Recovery
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          Sleep, soreness & readiness check-ins
        </h1>
      </div>

      <form onSubmit={handleAdd} className="mt-5 grid gap-3 border border-[#E0E0E0] bg-white p-4 sm:grid-cols-2 lg:grid-cols-[7rem_7rem_7rem_1fr_auto]">
        <input
          required
          type="number"
          min="0"
          max="24"
          step="0.1"
          value={sleepHours}
          onChange={(e) => setSleepHours(e.target.value)}
          placeholder="Sleep (h)"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <input
          required
          type="number"
          min="1"
          max="10"
          value={soreness}
          onChange={(e) => setSoreness(e.target.value)}
          placeholder="Sore 1-10"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <input
          required
          type="number"
          min="0"
          max="100"
          value={readinessPct}
          onChange={(e) => setReadinessPct(e.target.value)}
          placeholder="Ready %"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 font-mono text-sm outline-none"
        />
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Recovery notes"
          className="h-10 border-b border-[#8D8D8D] bg-[#F4F4F4] px-3 text-sm outline-none focus:outline-2 focus:outline-[#0F62FE]"
        />
        <button
          disabled={busy}
          type="submit"
          className="h-10 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          {busy ? "Saving..." : "Check in"}
        </button>
      </form>

      <div className="mt-5 divide-y divide-[#E0E0E0] border border-[#E0E0E0] bg-white">
        {logs.map((r) => (
          <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-mono text-sm font-semibold text-[#161616]">
                {r.readinessPct}% Ready • {r.sleepHours}h sleep • Soreness {r.soreness}/10
              </p>
              <p className="mt-1 text-xs text-[#525252]">
                {r.loggedOn} {r.notes ? `— ${r.notes}` : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleDelete(r.id)}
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
