import { features, routines, stats } from "./data";
import { ButtonLink, Eyebrow, SectionHeading } from "./primitives";

export function SystemsSection() {
  return (
    <section id="systems" className="bg-[#F4F4F4] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="One workspace"
          title="The important parts of life finally talk to each other."
          text="A unified workspace for the categories people usually manage across separate apps, notes, and spreadsheets."
        />
        <div className="mt-12 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] lg:grid-cols-3">
          <div className="bg-white p-8 lg:col-span-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#0F62FE]">
              Unified intelligence
            </span>
            <h3 className="mt-8 max-w-2xl text-3xl font-normal leading-tight text-[#161616] sm:text-4xl">
              Ask once. Update everything that depends on it.
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#525252]">
              Tell the AI you are traveling, tired, overspending, or chasing a
              deadline. It reshapes your budgets, workouts, work sprints, and
              errands automatically.
            </p>
          </div>
          <div className="bg-white">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center justify-between border-b border-[#E0E0E0] px-5 py-4 last:border-b-0"
              >
                <span className="text-sm font-medium text-[#161616]">
                  {feature}
                </span>
                <span className="font-mono text-sm text-[#0F62FE]">+</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsBand() {
  return (
    <section className="border-y border-[#393939] bg-[#161616] px-4 py-14 text-white sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-3">
        {stats.map(([value, label]) => (
          <div key={label} className="border-l-2 border-[#0F62FE] pl-5">
            <p className="font-mono text-4xl font-semibold text-white sm:text-5xl">
              {value}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#C6C6C6]">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section id="workflow" className="bg-white px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Daily rhythm</Eyebrow>
          <h2 className="mt-4 text-3xl font-normal leading-tight tracking-tight text-[#161616] sm:text-5xl">
            From noisy input to a precise next move.
          </h2>
        </div>
        <div className="grid gap-px border border-[#E0E0E0] bg-[#E0E0E0]">
          {routines.map((routine) => (
            <article
              key={routine.step}
              className="grid gap-5 bg-[#F4F4F4] p-6 transition hover:bg-[#E8E8E8] sm:grid-cols-[4rem_1fr]"
            >
              <span className="grid size-12 place-items-center bg-[#161616] font-mono text-base font-semibold text-white">
                {routine.step}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-[#161616]">
                  {routine.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#525252] sm:text-base">
                  {routine.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AccessSection() {
  return (
    <section id="access" className="bg-[#F4F4F4] px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 border border-[#E0E0E0] bg-white p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-12">
        <div>
          <Eyebrow>Get started</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl font-normal leading-tight tracking-tight text-[#161616] sm:text-5xl">
            Build the life dashboard you keep trying to assemble by hand.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-[#525252]">
            Sign in or create an account to manage finance, gym, work, and
            todos in one connected workspace.
          </p>
        </div>
        <div className="flex flex-col gap-3 border border-[#E0E0E0] bg-[#F4F4F4] p-6">
          <ButtonLink href="/signup" variant="primary">
            Create an account
          </ButtonLink>
          <ButtonLink href="/login" variant="secondary">
            Sign in to workspace
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
