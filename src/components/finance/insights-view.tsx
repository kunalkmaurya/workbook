import Link from "next/link";
import type { FinanceSnapshot } from "./types";

export function InsightsView({ snapshot }: { snapshot: FinanceSnapshot }) {
  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E0E0E0] pb-5">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Finance • AI insights
          </span>
          <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
            Live recommendations from your PostgreSQL ledger
          </h1>
        </div>
        <Link
          href="/dashboard/finance"
          className="inline-flex h-10 items-center border border-[#161616] bg-white px-4 text-xs font-medium text-[#161616] hover:bg-[#E8E8E8]"
        >
          Back to overview
        </Link>
      </div>

      <div className="mt-5 grid gap-4">
        {snapshot.insights.length === 0 ? (
          <div className="border border-[#E0E0E0] bg-white p-6 text-sm text-[#525252]">
            All budgets, subscriptions, and savings goals look balanced right now.
          </div>
        ) : (
          snapshot.insights.map((ins) => {
            const borderColor =
              ins.severity === "warning"
                ? "border-l-[#DA1E28]"
                : ins.severity === "positive"
                  ? "border-l-[#198038]"
                  : "border-l-[#0F62FE]";

            return (
              <div key={ins.id} className={`border border-[#E0E0E0] border-l-4 ${borderColor} bg-white p-5`}>
                <p className="font-mono text-xs uppercase tracking-wider text-[#525252]">
                  {ins.category}
                </p>
                <h2 className="mt-1.5 text-lg font-semibold text-[#161616]">{ins.title}</h2>
                <p className="mt-1.5 text-sm leading-6 text-[#525252]">{ins.detail}</p>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
