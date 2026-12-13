import Link from "next/link";
import type { GymSnapshot } from "./types";

export function GymOverview({ snapshot }: { snapshot: GymSnapshot }) {
  const proteinPct = Math.min(100, Math.round((snapshot.todayProteinG / snapshot.proteinTargetG) * 100));

  const cards = [
    {
      label: "Workouts",
      value: `${snapshot.completedWorkouts} / ${snapshot.totalWorkouts}`,
      meta: "Exercises completed",
      href: "/dashboard/gym/workouts",
    },
    {
      label: "Recovery",
      value: `${snapshot.latestReadinessPct}%`,
      meta: `${snapshot.recoveryLogs[0]?.sleepHours ?? 0}h sleep logged`,
      href: "/dashboard/gym/recovery",
    },
    {
      label: "Protein today",
      value: `${snapshot.todayProteinG}g`,
      meta: `${proteinPct}% of ${snapshot.proteinTargetG}g target`,
      href: "/dashboard/gym/nutrition",
    },
    {
      label: "Tracked PRs",
      value: `${snapshot.progressPrs.length}`,
      meta: "Active lift benchmarks",
      href: "/dashboard/gym/progress",
    },
  ];

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-[#E0E0E0] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Gym • Training plan
          </span>
          <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-4xl">
            Training, recovery, nutrition, and strength progress.
          </h1>
        </div>
        <Link
          href="/dashboard/gym/workouts"
          className="inline-flex h-11 shrink-0 items-center bg-[#0F62FE] px-5 text-sm font-medium text-white hover:bg-[#0353E9]"
        >
          Open workouts →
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
              Active workout queue
            </h2>
            <Link href="/dashboard/gym/workouts" className="text-xs font-medium text-[#0F62FE] hover:underline">
              Manage →
            </Link>
          </div>
          <div className="divide-y divide-[#E0E0E0]">
            {snapshot.workouts.slice(0, 5).map((w) => (
              <div key={w.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <div>
                  <p className="font-medium text-[#161616]">{w.exerciseName}</p>
                  <p className="font-mono text-xs text-[#525252]">
                    {w.dayLabel} • {w.setsReps} • {w.loadKg} kg
                  </p>
                </div>
                <span
                  className={`px-2.5 py-0.5 text-xs font-medium ${
                    w.done ? "bg-[#DEFBE6] text-[#0E6027]" : "bg-[#E0E0E0] text-[#525252]"
                  }`}
                >
                  {w.done ? "Done" : "Queued"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#E0E0E0] bg-white">
          <div className="flex items-center justify-between border-b border-[#E0E0E0] bg-[#E0E0E0] px-5 py-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#161616]">
              AI coach notes
            </h2>
            <Link href="/dashboard/gym/coach" className="text-xs font-medium text-[#0F62FE] hover:underline">
              Details →
            </Link>
          </div>
          <div className="divide-y divide-[#E0E0E0]">
            {snapshot.coachTips.map((tip) => (
              <div key={tip.id} className="p-4">
                <p className="font-mono text-[11px] uppercase text-[#0F62FE]">{tip.topic}</p>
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
