import { heroSlides, heroCtas } from "@/content/hero";

const gradientText =
  "italic bg-clip-text text-transparent bg-[linear-gradient(105deg,#A7C7D3,var(--color-accent)_55%,#CFE1E8)]";

const delayClass = ["[animation-delay:0s]", "[animation-delay:-7s]", "[animation-delay:-14s]"];

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-ink px-6 pb-[180px] pt-[120px] text-center md:px-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_40%,rgba(46,64,73,0.35)_0%,transparent_66%),radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(127,168,184,0.12)_0%,transparent_60%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[300px] font-semibold leading-none text-accent/[0.04] md:text-[720px]"
      >
        B
      </div>

      <div className="relative flex min-h-[380px] w-full max-w-[860px] items-center justify-center">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 flex flex-col items-center justify-center opacity-0 animate-hero-cycle ${delayClass[i]}`}
          >
            <p className="mb-[26px] flex items-center gap-3.5 text-[11px] uppercase tracking-[0.28em] text-accent">
              <span className="inline-block h-px w-9 bg-accent" />
              {slide.eyebrow}
            </p>
            <h1 className="mb-7 font-serif text-[clamp(52px,6vw,88px)] font-light leading-[1.05] tracking-[-0.015em] text-white">
              {slide.line1}
              <br />
              <span className={gradientText}>{slide.line2}</span>
            </h1>
            <p className="max-w-[520px] text-base font-light leading-[1.75] text-white/60">
              {slide.body}
            </p>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-[116px] z-[3] flex flex-col items-center gap-[34px]">
        <div className="flex flex-wrap items-center justify-center gap-[26px]">
          <a
            href={heroCtas.primary.href}
            className="bg-[linear-gradient(135deg,var(--color-accent),#CFE1E8)] px-[38px] py-[17px] text-[13px] font-semibold uppercase tracking-[0.1em] text-ink no-underline shadow-[0_10px_34px_rgba(127,168,184,0.4)] transition hover:-translate-y-0.5 hover:brightness-[1.08]"
          >
            {heroCtas.primary.label}
          </a>
          <a
            href={heroCtas.secondary.href}
            className="flex items-center gap-2.5 border-b border-white/25 pb-1 text-[13px] uppercase tracking-[0.1em] text-white/75 no-underline transition-colors hover:text-white"
          >
            {heroCtas.secondary.label}
          </a>
        </div>
        <div className="flex items-center gap-2.5">
          {delayClass.map((d, i) => (
            <span
              key={i}
              className={`h-[9px] w-[9px] rounded-[20px] bg-accent opacity-[0.38] animate-dot-cycle ${d}`}
            />
          ))}
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-[2] block h-[130px] w-full"
      >
        <path
          d="M0,160 L0,96 C240,20 480,20 720,74 C960,128 1200,150 1440,72 L1440,160 Z"
          fill="#F1F4F5"
        />
      </svg>
    </section>
  );
}
