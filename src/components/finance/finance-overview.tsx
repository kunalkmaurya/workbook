import Link from "next/link";
import type { FinanceSnapshot } from "./types";

export function FinanceOverview({ snapshot }: { snapshot: FinanceSnapshot }) {
  const savingsPct =
    snapshot.totalSavingsTarget > 0
      ? Math.round((snapshot.totalSavingsCurrent / snapshot.totalSavingsTarget) * 100)
      : 0;

  const cards = [
    {
      label: "Available cashflow",
      value: `$${snapshot.availableCashflow.toLocaleString("en-US", { maximumFractionDigits: 0 })}`,
      meta: `$${snapshot.totalIncome.toLocaleString()} in • $${snapshot.totalExpenses.toLocaleString()} out`,
      href: "/dashboard/finance/transactions",
    },
    {
      label: "Monthly budgets",
      value: `$${snapshot.totalBudgetLimit.toLocaleString("en-US", { maximumFractionDigits: 0 })}`,
      meta: `${snapshot.budgets.length} active categories`,
      href: "/dashboard/finance/budgets",
    },
    {
      label: "Subscriptions",
      value: `$${snapshot.monthlySubscriptionCost.toFixed(0)}/mo`,
      meta: `${snapshot.subscriptions.filter((s) => s.status === "active").length} active recurring`,
      href: "/dashboard/finance/subscriptions",
    },
    {
      label: "Savings progress",
      value: `${savingsPct}%`,
      meta: `$${snapshot.totalSavingsCurrent.toLocaleString()} of $${snapshot.totalSavingsTarget.toLocaleString()}`,
      href: "/dashboard/finance/savings",
    },
  ];

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-[#E0E0E0] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Finance overview
          </span>
          <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-4xl">
            Cashflow, budgets, subscriptions, and savings.
          </h1>
        </div>
        <Link
          href="/dashboard/finance/transactions"
          className="inline-flex h-11 shrink-0 items-center bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          + Add transaction
        </Link>
      </div>

      <div className="mt-5 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="bg-white p-5 transition hover:bg-[#E8E8E8]">
            <p className="font-mono text-xs uppercase tracking-wider text-[#0F62FE]">{c.label}</p>
            <p className="mt-2.5 font-mono text-2xl font-semibold text-[#161616]">{c.value}</p>
            <p className="mt-1.5 text-xs text-[#525252]">{c.meta}</p>
          </Link>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="border border-[#E0E0E0] bg-white">
          <div className="flex items-center justify-between border-b border-[#E0E0E0] bg-[#E0E0E0] px-5 py-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#161616]">
              Recent transactions
            </h2>
            <Link href="/dashboard/finance/transactions" className="text-xs font-medium text-[#0F62FE] hover:underline">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-[#E0E0E0]">
            {snapshot.transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <div>
                  <p className="font-medium text-[#161616]">{tx.title}</p>
                  <p className="font-mono text-xs text-[#525252]">
                    {tx.category} • {tx.occurredOn}
                  </p>
                </div>
                <span
                  className={`font-mono font-semibold ${
                    tx.type === "income" ? "text-[#198038]" : "text-[#161616]"
                  }`}
                >
                  {tx.type === "income" ? "+" : "-"}${tx.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#E0E0E0] bg-white">
          <div className="flex items-center justify-between border-b border-[#E0E0E0] bg-[#E0E0E0] px-5 py-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#161616]">
              Live AI insights
            </h2>
            <Link href="/dashboard/finance/insights" className="text-xs font-medium text-[#0F62FE] hover:underline">
              Details →
            </Link>
          </div>
          <div className="divide-y divide-[#E0E0E0]">
            {snapshot.insights.map((ins) => (
              <div key={ins.id} className="p-4">
                <p className="font-mono text-[11px] uppercase text-[#0F62FE]">{ins.category}</p>
                <p className="mt-1 text-sm font-semibold text-[#161616]">{ins.title}</p>
                <p className="mt-1 text-xs text-[#525252]">{ins.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
