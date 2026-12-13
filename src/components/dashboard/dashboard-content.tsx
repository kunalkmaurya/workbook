import type { DashboardView } from "./types";

export function DashboardContent({ view }: { view: DashboardView }) {
  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-col gap-5 border-b border-[#E0E0E0] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            {view.eyebrow}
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
        {view.cards.map((card) => (
          <div
            key={card.label}
            className="bg-white p-5 transition hover:bg-[#E8E8E8]"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-[#0F62FE]">
              {card.label}
            </p>
            <h2 className="mt-3 text-lg font-semibold text-[#161616]">
              {card.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#525252]">{card.meta}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="border-l-4 border-[#0F62FE] bg-[#161616] p-6 text-white">
          <p className="font-mono text-xs uppercase tracking-wider text-[#78A9FF]">
            AI synthesis
          </p>
          <p className="mt-4 text-lg font-normal leading-7 text-[#F4F4F4] sm:text-xl">
            {view.synthesis}
          </p>
        </div>

        <div className="border border-[#E0E0E0] bg-white">
          <p className="border-b border-[#E0E0E0] bg-[#E0E0E0] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#161616]">
            Suggested actions
          </p>
          <div className="divide-y divide-[#E0E0E0]">
            {view.actions.map((item) => (
              <div key={item} className="px-5 py-3.5 text-sm font-medium text-[#161616]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
