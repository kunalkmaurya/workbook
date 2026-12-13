import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  const classes =
    variant === "primary"
      ? "bg-[#0F62FE] text-white hover:bg-[#0353E9]"
      : "border border-[#161616] bg-white text-[#161616] hover:bg-[#E8E8E8]";

  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center justify-between gap-4 px-5 text-sm font-medium transition focus:outline-2 focus:outline-offset-2 focus:outline-[#0F62FE] ${classes}`}
    >
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center bg-[#D0E2FF] px-3 py-1 text-xs font-medium tracking-[0.06em] text-[#0043CE]">
      {children}
    </span>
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
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-3xl font-normal leading-tight tracking-tight text-[#161616] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-[#525252] sm:text-lg">
        {text}
      </p>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#393939] bg-[#161616] text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Workbook AI logo" className="size-6" />
            <span>Workbook AI</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-[#C6C6C6] md:flex">
            <a className="transition hover:text-white" href="#systems">
              Systems
            </a>
            <a className="transition hover:text-white" href="#workflow">
              Workflow
            </a>
            <a className="transition hover:text-white" href="#access">
              Access
            </a>
          </nav>
        </div>
        <div className="flex items-center">
          <Link
            href="/login"
            className="flex h-16 items-center border-l border-[#393939] px-5 text-sm font-medium text-[#F4F4F4] transition hover:bg-[#262626]"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="flex h-16 items-center bg-[#0F62FE] px-5 text-sm font-medium text-white transition hover:bg-[#0353E9]"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
