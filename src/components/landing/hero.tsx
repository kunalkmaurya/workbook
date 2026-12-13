import { modules } from "./data";
import { ButtonLink, Eyebrow } from "./primitives";

const scheduleRows = [
  { time: "10:00", title: "Deep work: Launch brief", tag: "Work" },
  { time: "13:00", title: "Cap dining spend at $42", tag: "Finance" },
  { time: "18:30", title: "Upper body strength (45m)", tag: "Gym" },
];

export function Hero() {
  return (
    <section className="border-b border-[#E0E0E0] bg-white">
      <div className="mx-auto grid min-h-[calc(100svh-3rem)] max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <Eyebrow>AI operating system for everyday life</Eyebrow>
          <h1 className="mt-6 max-w-3xl text-4xl font-light leading-[1.08] tracking-tight text-[#161616] sm:text-6xl">
            One structured workspace for{" "}
            <span className="font-semibold">money, fitness, work, and life.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#525252] sm:text-lg">
            Workbook AI connects your budgets, training splits, deep work
            blocks, and daily todos into a single plan that adapts as your day
            moves.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/signup">Start for free</ButtonLink>
            <ButtonLink href="#systems" variant="secondary">
              Explore systems
            </ButtonLink>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-px border border-[#E0E0E0] bg-[#E0E0E0]">
            <div className="bg-[#F4F4F4] p-4">
              <p className="font-mono text-2xl font-semibold text-[#161616]">4 in 1</p>
              <p className="mt-1 text-xs text-[#525252]">Unified systems</p>
            </div>
            <div className="bg-[#F4F4F4] p-4">
              <p className="font-mono text-2xl font-semibold text-[#0F62FE]">100%</p>
              <p className="mt-1 text-xs text-[#525252]">AI synchronized</p>
            </div>
            <div className="bg-[#F4F4F4] p-4">
              <p className="font-mono text-2xl font-semibold text-[#161616]">0</p>
              <p className="mt-1 text-xs text-[#525252]">Tab switching</p>
            </div>
          </div>
        </div>

        <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-4">
          <div className="border border-[#E0E0E0] bg-white p-5">
            <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#525252]">
                  Command Center
                </p>
                <p className="mt-1 text-lg font-semibold text-[#161616]">
                  Monday, May 11
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 bg-[#DEFBE6] px-2.5 py-1 text-xs font-medium text-[#0E6027]">
                <span className="size-1.5 rounded-full bg-[#198038]" />
                Live
              </span>
            </div>

            <div className="mt-4 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] sm:grid-cols-2">
              {modules.map((item) => (
                <div key={item.title} className="bg-[#F4F4F4] p-4 transition hover:bg-[#E8E8E8]">
                  <p className="text-xs font-medium text-[#525252]">{item.title}</p>
                  <p className="mt-2 font-mono text-2xl font-semibold text-[#161616]">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs text-[#525252]">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 border border-[#E0E0E0] bg-white">
              <p className="border-b border-[#E0E0E0] bg-[#F4F4F4] px-4 py-2 text-xs font-semibold text-[#161616]">
                Today&apos;s flow
              </p>
              <div className="divide-y divide-[#E0E0E0]">
                {scheduleRows.map((row) => (
                  <div key={row.time} className="flex items-center justify-between px-4 py-2.5 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[#525252]">{row.time}</span>
                      <span className="font-medium text-[#161616]">{row.title}</span>
                    </div>
                    <span className="bg-[#D0E2FF] px-2 py-0.5 text-[11px] font-medium text-[#0043CE]">
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 border-l-4 border-[#0F62FE] bg-[#161616] p-4 text-white">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#78A9FF]">
                AI synthesis
              </p>
              <p className="mt-1.5 text-sm leading-6 text-[#F4F4F4]">
                Leg day moved to Thursday so your 10 AM launch block stays
                protected and dining remains under $42.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
