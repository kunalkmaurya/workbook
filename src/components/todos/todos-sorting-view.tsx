"use client";

import { useState } from "react";
import type { TodosSnapshot } from "./types";

export function TodosSortingView({ initialSnapshot }: { initialSnapshot: TodosSnapshot }) {
  const [snapshot, setSnapshot] = useState(initialSnapshot);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleAutoSort() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/todos/auto-sort", { method: "POST" });
      if (res.ok) {
        const data = (await res.json()) as { sortedCount: number; snapshot: TodosSnapshot };
        setSnapshot(data.snapshot);
        setMessage(
          data.sortedCount > 0
            ? `Sorted ${data.sortedCount} inbox task(s) into Today, Errands, Home, and Waiting.`
            : "Inbox is already empty.",
        );
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E0E0E0] pb-5">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Todos • AI sorting
          </span>
          <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
            Smart task classification & batching
          </h1>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => void handleAutoSort()}
          className="h-11 bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9] disabled:opacity-60"
        >
          {busy ? "Sorting..." : `Auto-sort Inbox (${snapshot.inboxCount})`}
        </button>
      </div>

      {message ? (
        <div className="mt-5 border-l-4 border-[#198038] bg-[#DEFBE6] px-4 py-3 text-sm font-medium text-[#0E6027]">
          {message}
        </div>
      ) : null}

      <div className="mt-5 grid gap-4">
        {snapshot.sortingTips.map((tip) => {
          const borderColor =
            tip.tone === "warning"
              ? "border-l-[#DA1E28]"
              : tip.tone === "positive"
                ? "border-l-[#198038]"
                : "border-l-[#0F62FE]";

          return (
            <div key={tip.id} className={`border border-[#E0E0E0] border-l-4 ${borderColor} bg-white p-5`}>
              <p className="font-mono text-xs uppercase tracking-wider text-[#525252]">
                {tip.bucket}
              </p>
              <h2 className="mt-1.5 text-lg font-semibold text-[#161616]">{tip.title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-[#525252]">{tip.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
