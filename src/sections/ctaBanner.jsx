import { ctaBanner } from "@/content/ctaBanner";
import Link from "next/link";

export default function CtaBanner() {
  const tel = ctaBanner.phone.replace(/[^+\d]/g, "");

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(125deg,#1C2B33_0%,#2C4049_45%,var(--color-accent-deep)_100%)] px-6 py-24 md:px-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_120%_at_85%_50%,rgba(207,225,232,0.18)_0%,transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-30px] top-1/2 -translate-y-1/2 select-none font-serif text-[200px] font-semibold leading-none text-white/[0.05] md:text-[360px]"
      >
        {ctaBanner.watermark}
      </div>
      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-12">
        <div className="max-w-[620px]">
          <p className="mb-[18px] text-[11px] uppercase tracking-[0.26em] text-[#cfe1e8]/85">{ctaBanner.eyebrow}</p>
          <h2 className="font-serif text-[clamp(34px,4vw,54px)] font-light leading-[1.08] tracking-[-0.01em] text-white">
            {ctaBanner.titleLead}{" "}
            <span className="bg-[linear-gradient(105deg,#CFE1E8,#fff)] bg-clip-text italic text-transparent">
              {ctaBanner.titleAccent}
            </span>
          </h2>
          <p className="mt-[18px] max-w-[480px] text-[15px] leading-[1.75] text-white/[0.62]">{ctaBanner.body}</p>
        </div>
        <div className="flex flex-col items-start gap-4">
          <a
            href={ctaBanner.primaryCta.href}
            className="whitespace-nowrap bg-[linear-gradient(135deg,#fff,#CFE1E8)] px-11 py-[18px] text-[13px] font-semibold uppercase tracking-[0.1em] text-ink no-underline shadow-[0_14px_40px_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 hover:brightness-[1.05]"
          >
            {ctaBanner.primaryCta.label}
          </a>
          <Link
            href={`tel:${tel}`}
            className="flex items-center gap-2.5 pl-1 text-[14px] tracking-[0.06em] text-white/[0.78] no-underline transition-colors hover:text-white"
          >
            {ctaBanner.callPrefix} {ctaBanner.phone} →
          </Link>
        </div>
      </div>
    </section>
  );
}
