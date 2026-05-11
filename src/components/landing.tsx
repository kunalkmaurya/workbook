const modules = [
  {
    title: "Finance",
    metric: "$8.4k",
    detail: "cashflow mapped",
  },
  {
    title: "Training",
    metric: "5 day",
    detail: "adaptive split",
  },
  {
    title: "Work",
    metric: "12",
    detail: "deep blocks protected",
  },
  {
    title: "Tasks",
    metric: "38%",
    detail: "less admin drift",
  },
];

const features = [
  "Personal command center",
  "AI planning across life areas",
  "Finance, gym, work, and todos",
  "Weekly reviews without spreadsheets",
  "Context-aware reminders",
  "Private by design workspace",
];

const routines = [
  {
    step: "01",
    title: "Capture",
    text: "Drop expenses, workouts, meetings, ideas, and errands into one fast inbox.",
  },
  {
    step: "02",
    title: "Reason",
    text: "AI turns scattered inputs into budgets, training blocks, work priorities, and next actions.",
  },
  {
    step: "03",
    title: "Act",
    text: "Wake up to a day plan that knows your money, energy, calendar, and deadlines.",
  },
];

const stats = [
  ["4", "core systems"],
  ["24/7", "AI organizer"],
  ["0", "tab switching"],
];

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light";
};

export function ButtonLink({
  href,
  children,
  variant = "dark",
}: ButtonLinkProps) {
  const classes =
    variant === "dark"
      ? "bg-black text-white hover:bg-zinc-800"
      : "border border-zinc-300 bg-white text-black hover:border-black";

  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition ${classes}`}
    >
      {children}
    </a>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-zinc-500">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-4xl font-semibold leading-tight text-black sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-zinc-600 sm:text-lg">{text}</p>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Workbook AI home">
          <span className="grid size-9 place-items-center rounded-full bg-black text-sm font-semibold text-white">
            W
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-black">
            Workbook AI
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-zinc-600 md:flex">
          <a className="transition hover:text-black" href="#systems">
            Systems
          </a>
          <a className="transition hover:text-black" href="#workflow">
            Workflow
          </a>
          <a className="transition hover:text-black" href="#access">
            Access
          </a>
        </nav>
        <ButtonLink href="#access" variant="light">
          Join waitlist
        </ButtonLink>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200 bg-white">
      <div className="absolute inset-x-0 top-0 h-px bg-black" />
      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <Eyebrow>AI operating system for everyday life</Eyebrow>
          <h1 className="mt-7 max-w-5xl text-6xl font-semibold leading-[0.95] text-black sm:text-7xl lg:text-8xl">
            Manage money, fitness, work, and todos in one calm place.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl">
            Workbook AI turns your finance goals, gym routines, projects, and
            daily tasks into one intelligent plan that moves with your real life.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#access">Start building control</ButtonLink>
            <ButtonLink href="#systems" variant="light">
              Explore systems
            </ButtonLink>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-3 shadow-2xl shadow-zinc-200/70">
            <div className="rounded-[1.5rem] border border-zinc-200 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
                <div>
                  <p className="text-sm font-medium text-zinc-500">Today</p>
                  <p className="mt-1 text-2xl font-semibold text-black">
                    Monday plan
                  </p>
                </div>
                <span className="rounded-full bg-black px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white">
                  Live
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {modules.map((module) => (
                  <div
                    className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5"
                    key={module.title}
                  >
                    <p className="text-sm font-medium text-zinc-500">
                      {module.title}
                    </p>
                    <p className="mt-5 text-3xl font-semibold text-black">
                      {module.metric}
                    </p>
                    <p className="mt-2 text-sm text-zinc-500">{module.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-black p-5 text-white">
                <p className="text-sm text-zinc-400">AI recommendation</p>
                <p className="mt-3 text-xl font-medium leading-7">
                  Move leg day to 6:30 PM, protect the 10 AM focus block, and
                  cap dining spend at $42 today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SystemsSection() {
  return (
    <section id="systems" className="bg-zinc-50 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="One workspace"
          title="The important parts of life finally talk to each other."
          text="A clean dashboard for the categories people usually manage in separate apps, notes, sheets, and memory."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-200 lg:grid-cols-3">
          <div className="bg-white p-8 lg:col-span-2">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">
              Unified intelligence
            </p>
            <h3 className="mt-16 max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl">
              Ask once. Update everything that depends on it.
            </h3>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600">
              Tell the AI you are traveling, tired, overspending, or chasing a
              deadline. It reshapes the plan across budgets, workouts, work
              sprints, and chores.
            </p>
          </div>
          <div className="grid bg-white p-4">
            {features.map((feature) => (
              <div
                className="flex items-center justify-between border-b border-zinc-200 px-4 py-5 last:border-b-0"
                key={feature}
              >
                <span className="text-sm font-medium text-black">{feature}</span>
                <span className="text-zinc-400">+</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section id="workflow" className="bg-white px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Daily rhythm</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold leading-tight text-black sm:text-5xl">
              From noisy input to a precise next move.
            </h2>
          </div>
          <div className="grid gap-4">
            {routines.map((routine) => (
              <article
                className="grid gap-6 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:grid-cols-[5rem_1fr]"
                key={routine.step}
              >
                <span className="text-3xl font-semibold text-zinc-300">
                  {routine.step}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-black">
                    {routine.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-zinc-600">
                    {routine.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsBand() {
  return (
    <section className="border-y border-zinc-200 bg-black px-5 py-16 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-3">
        {stats.map(([value, label]) => (
          <div key={label}>
            <p className="text-5xl font-semibold">{value}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.24em] text-zinc-400">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AccessSection() {
  return (
    <section id="access" className="bg-zinc-50 px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-zinc-200 bg-white p-6 sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:p-12">
        <div>
          <Eyebrow>Early access</Eyebrow>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight text-black sm:text-6xl">
            Build the life dashboard you keep trying to assemble by hand.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
            A professional, minimal foundation for the full product: finance,
            gym, work, todos, and AI planning ready to expand into the app.
          </p>
        </div>
        <form className="self-end rounded-3xl border border-zinc-200 bg-zinc-50 p-4">
          <label className="sr-only" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="h-14 w-full rounded-full border border-zinc-200 bg-white px-5 text-base text-black outline-none transition placeholder:text-zinc-400 focus:border-black"
          />
          <button className="mt-3 h-14 w-full rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-zinc-800">
            Request access
          </button>
        </form>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-white px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-zinc-200 pt-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>Workbook AI</p>
        <p>Finance. Fitness. Work. Todos. One AI plan.</p>
      </div>
    </footer>
  );
}
