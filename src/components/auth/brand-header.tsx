import Link from "next/link";

export function AuthBrandHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <Link href="/" className="inline-flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Workbook AI logo" className="size-7" />
        <span className="text-sm font-semibold tracking-wide text-[#161616]">
          Workbook AI
        </span>
      </Link>
      <div className="mt-7">
        <span className="inline-flex bg-[#D0E2FF] px-2.5 py-1 text-xs font-medium text-[#0043CE]">
          {eyebrow}
        </span>
        <h1 className="mt-3 text-2xl font-normal text-[#161616] sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-[#525252]">{subtitle}</p>
      </div>
    </>
  );
}
