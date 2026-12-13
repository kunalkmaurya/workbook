import Link from "next/link";
import type { TodosSnapshot } from "./types";

export function TodosOverview({ snapshot }: { snapshot: TodosSnapshot }) {
  const cards = [
    { label: "Today", value: `${snapshot.todayCount}`, meta: "Open tasks", href: "/dashboard/todos" },
    { label: "Inbox", value: `${snapshot.inboxCount}`, meta: "Needs sorting", href: "/dashboard/todos/inbox" },
    { label: "Errands", value: `${snapshot.errandsCount}`, meta: "Outside stops", href: "/dashboard/todos/errands" },
    { label: "Waiting", value: `${snapshot.waitingCount}`, meta: "Follow-ups", href: "/dashboard/todos/waiting" },
  ];

  const todayTasks = snapshot.items.filter((i) => i.bucket === "today");

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-[#E0E0E0] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Todos • Today
          </span>
          <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-4xl">
            Organize tasks, errands, home chores, and follow-ups.
          </h1>
        </div>
        <Link
          href="/dashboard/todos/sorting"
          className="inline-flex h-11 shrink-0 items-center bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          AI sort inbox →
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
              Today&apos;s queue
            </h2>
            <Link href="/dashboard/todos/inbox" className="text-xs font-medium text-[#0F62FE] hover:underline">
              Open inbox →
            </Link>
          </div>
          <div className="divide-y divide-[#E0E0E0]">
            {todayTasks.map((t) => (
              <div key={t.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <span className={t.done ? "line-through text-[#525252]" : "font-medium text-[#161616]"}>
                  {t.title}
                </span>
                <span
                  className={`px-2.5 py-0.5 text-xs font-medium ${
                    t.done ? "bg-[#DEFBE6] text-[#0E6027]" : "bg-[#D0E2FF] text-[#0043CE]"
                  }`}
                >
                  {t.done ? "Done" : t.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#E0E0E0] bg-white">
          <div className="flex items-center justify-between border-b border-[#E0E0E0] bg-[#E0E0E0] px-5 py-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#161616]">
              AI sorting notes
            </h2>
            <Link href="/dashboard/todos/sorting" className="text-xs font-medium text-[#0F62FE] hover:underline">
              Open →
            </Link>
          </div>
          <div className="divide-y divide-[#E0E0E0]">
            {snapshot.sortingTips.map((tip) => (
              <div key={tip.id} className="p-4">
                <p className="font-mono text-[11px] uppercase text-[#0F62FE]">{tip.bucket}</p>
                <p className="mt-1 text-sm font-semibold text-[#161616]">{tip.title}</p>
                <p className="mt-1 text-xs text-[#525252]">{tip.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
