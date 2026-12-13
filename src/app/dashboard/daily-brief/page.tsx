import Link from "next/link";
import { dashboardViews } from "@/components/dashboard/data";

export default function DailyBriefPage() {
  const view = dashboardViews["All systems"];

  return (
    <section className="min-h-0 flex-1 overflow-y-auto bg-[#F4F4F4] p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-[#E0E0E0] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
            Daily brief
          </span>
          <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-4xl">
            Today&apos;s briefing & priorities
          </h1>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex h-11 items-center bg-[#0F62FE] px-5 text-sm font-medium text-white transition hover:bg-[#0353E9]"
        >
          Back to command →
        </Link>
      </div>

      <div className="mt-6 border-l-4 border-[#0F62FE] bg-[#161616] p-6 text-white">
        <p className="font-mono text-xs uppercase tracking-wider text-[#78A9FF]">
          AI synthesis
        </p>
        <p className="mt-3 text-lg leading-7 text-[#F4F4F4]">{view.synthesis}</p>
      </div>

      <div className="mt-6 border border-[#E0E0E0] bg-white">
        <p className="border-b border-[#E0E0E0] bg-[#E0E0E0] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#161616]">
          Priority actions
        </p>
        <div className="divide-y divide-[#E0E0E0]">
          {view.actions.map((action, idx) => (
            <div key={action} className="flex items-center gap-4 px-5 py-4 text-sm font-medium text-[#161616]">
              <span className="font-mono text-xs text-[#0F62FE]">0{idx + 1}</span>
              <span>{action}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
