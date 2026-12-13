import Link from "next/link";
import { SectionHeading } from "./primitives";

const workspaceCards = [
  {
    code: "01 / FINANCE",
    title: "Cashflow & Budgets",
    description:
      "Track daily dining limits, recurring subscriptions, upcoming bills, and monthly savings goals without spreadsheets.",
    href: "/dashboard/finance",
  },
  {
    code: "02 / GYM",
    title: "Training & Recovery",
    description:
      "Adaptive 5-day splits, protein targets, readiness tracking, and automatic workout rescheduling around work blocks.",
    href: "/dashboard/gym",
  },
  {
    code: "03 / WORK",
    title: "Deep Work & Projects",
    description:
      "Protect high-leverage focus windows, prep launch reviews, and batch low-priority admin threads after hours.",
    href: "/dashboard/work",
  },
  {
    code: "04 / TODOS",
    title: "Tasks & Errands",
    description:
      "Group inbox items by energy and location so errands happen right after the gym instead of breaking focus.",
    href: "/dashboard/todos",
  },
];

const faqs = [
  {
    q: "How does Workbook AI connect all four areas?",
    a: "Changes in one workspace automatically inform the others—like shifting leg day when a morning work deadline moves.",
  },
  {
    q: "What roles are supported out of the box?",
    a: "Every account uses role-based access control with End User workspaces and an Admin Console for user and role management.",
  },
  {
    q: "Where is my account and session data stored?",
    a: "User accounts, hashed credentials, and active sessions are stored securely in PostgreSQL with httpOnly session cookies.",
  },
  {
    q: "Can I use only the workspaces I need?",
    a: "Yes. Switch between All systems or jump directly into dedicated Finance, Gym, Work, or Todos views anytime.",
  },
];

export function WorkspacesShowcaseSection() {
  return (
    <section className="border-t border-[#E0E0E0] bg-[#F4F4F4] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Dedicated workspaces"
          title="Four focused environments, one shared context."
          text="Every area of your day gets its own dedicated workspace while staying synchronized with the rest of your plan."
        />
        <div className="mt-12 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] sm:grid-cols-2 lg:grid-cols-4">
          {workspaceCards.map((card) => (
            <Link
              key={card.code}
              href={card.href}
              className="group flex flex-col justify-between bg-white p-6 transition hover:bg-[#E8E8E8]"
            >
              <div>
                <p className="font-mono text-xs text-[#0F62FE]">{card.code}</p>
                <h3 className="mt-3 text-xl font-semibold text-[#161616]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#525252]">
                  {card.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#0F62FE] group-hover:underline">
                Open workspace <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="border-t border-[#E0E0E0] bg-white px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Architecture & FAQ"
          title="Built for clarity, speed, and control."
          text="Everything you need to know about how Workbook AI organizes your data and daily workflow."
        />
        <div className="mt-12 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] md:grid-cols-2">
          {faqs.map((item) => (
            <div key={item.q} className="bg-[#F4F4F4] p-7">
              <h3 className="text-lg font-semibold text-[#161616]">{item.q}</h3>
              <p className="mt-2.5 text-sm leading-6 text-[#525252]">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
