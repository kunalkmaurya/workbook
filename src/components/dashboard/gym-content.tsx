import { gymExercises, gymStats, gymWeek } from "./data";
import type { DashboardView } from "./types";

export function GymContent({
  view,
  activeNavItem,
}: {
  view: DashboardView;
  activeNavItem: string;
}) {
  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-col gap-5 border-b border-[#E0E0E0] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Gym • {activeNavItem}
          </span>
          <h1 className="mt-3 max-w-2xl text-2xl font-normal leading-tight text-[#161616] sm:text-4xl">
            {view.title}
          </h1>
        </div>
        <button
          type="button"
          className="inline-flex h-11 shrink-0 items-center gap-3 bg-[#0F62FE] px-5 text-sm font-medium text-white transition hover:bg-[#0353E9]"
        >
          <span>{view.cta}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="mt-5 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] md:grid-cols-2 xl:grid-cols-4">
        {gymStats.map((stat) => (
          <div key={stat.label} className="bg-white p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#0F62FE]">
              {stat.label}
            </p>
            <p className="mt-2.5 font-mono text-2xl font-semibold text-[#161616]">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-[#525252]">{stat.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="border border-[#E0E0E0] bg-white">
          <h2 className="border-b border-[#E0E0E0] bg-[#E0E0E0] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#161616]">
            Today&apos;s session
          </h2>
          <div className="divide-y divide-[#E0E0E0]">
            {gymExercises.map((ex) => (
              <div key={ex.name} className="flex items-center justify-between px-5 py-3.5 text-sm">
                <div>
                  <p className="font-medium text-[#161616]">{ex.name}</p>
                  <p className="font-mono text-xs text-[#525252]">
                    {ex.sets} • {ex.load}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-0.5 text-xs font-medium ${
                    ex.done
                      ? "bg-[#DEFBE6] text-[#0E6027]"
                      : "bg-[#E0E0E0] text-[#525252]"
                  }`}
                >
                  {ex.done ? "Done" : "Queued"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#E0E0E0] bg-white">
          <h2 className="border-b border-[#E0E0E0] bg-[#E0E0E0] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#161616]">
            Weekly split
          </h2>
          <div className="divide-y divide-[#E0E0E0]">
            {gymWeek.map(([day, focus, status]) => (
              <div key={day} className="flex items-center justify-between px-5 py-3.5 text-sm">
                <span className="font-mono font-semibold text-[#0F62FE]">{day}</span>
                <span className="font-medium text-[#161616]">{focus}</span>
                <span className="text-xs text-[#525252]">{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
