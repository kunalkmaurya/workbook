import Link from "next/link";

const footerColumns = [
  {
    heading: "Platform",
    links: [
      { label: "Systems", href: "#systems" },
      { label: "Workflow", href: "#workflow" },
      { label: "Access", href: "#access" },
      { label: "Command Center", href: "/dashboard" },
    ],
  },
  {
    heading: "Workspaces",
    links: [
      { label: "Finance", href: "/dashboard/finance" },
      { label: "Gym & Training", href: "/dashboard/gym" },
      { label: "Deep Work", href: "/dashboard/work" },
      { label: "Todos", href: "/dashboard/todos" },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/signup" },
      { label: "AI Planner", href: "/dashboard/ai-planner" },
      { label: "Daily brief", href: "/dashboard/daily-brief" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#393939] bg-[#161616] text-[#C6C6C6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-12 border-b border-[#262626] pb-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Workbook AI logo" className="size-7" />
              <span className="text-base font-semibold tracking-wide text-white">
                Workbook AI
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#A8A8A8]">
              One structured AI workspace for personal finance, training splits,
              deep work, and daily execution.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-[#393939] bg-[#262626] px-3 py-1.5 text-xs text-[#F4F4F4]">
              <span className="size-2 rounded-full bg-[#42BE65]" />
              <span>All systems operational</span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <p className="font-mono text-xs uppercase tracking-wider text-[#8D8D8D]">
                  {col.heading}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[#C6C6C6] transition hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs text-[#8D8D8D] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Workbook AI. All rights reserved.</p>
          <p className="font-mono">Finance • Fitness • Work • Todos</p>
        </div>
      </div>
    </footer>
  );
}
