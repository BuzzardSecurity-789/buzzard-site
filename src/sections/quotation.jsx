import Image from "next/image";
import { quoteBenefits,photos } from "@/content/quoteBenefits";

export default function Quotation() {
  return (
    <section
      id="quotation"
      className="grid grid-cols-1 items-center gap-14 bg-white px-6 py-24 md:grid-cols-2 md:gap-20 md:px-14 md:py-[130px]"
    >
      <div className="relative px-11 py-10">
        <div
          aria-hidden="true"
          className="absolute left-1.5 top-0 z-0 h-[190px] w-[210px] rounded-[40px_40px_8px_40px] bg-[linear-gradient(150deg,var(--color-accent-deep),var(--color-accent))]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-2 right-2.5 z-0 h-[170px] w-[150px] rounded-[8px_40px_40px_40px] bg-[linear-gradient(150deg,var(--color-accent),var(--color-accent-deep))]"
        />
        <div aria-hidden="true" className="absolute bottom-[34px] left-[-6px] z-[3] text-[40px] leading-none text-accent">
          ✦
        </div>
        <div aria-hidden="true" className="absolute bottom-2 left-[30px] z-[3] text-[22px] leading-none text-accent">
          ✦
        </div>
        <div className="relative z-[1] grid grid-cols-[1.35fr_1fr] grid-rows-[200px_160px] gap-4">
          {photos.map((p,idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-[22px] shadow-[0_18px_44px_rgba(28,43,51,0.14)]"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute left-1/2 top-1/2 z-[4] flex h-[108px] w-[108px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white bg-[linear-gradient(150deg,var(--color-accent-deep),var(--color-accent))] text-center text-white shadow-[0_12px_30px_rgba(28,43,51,0.3)]">
          <span className="font-serif text-[34px] font-semibold leading-none">26</span>
          <span className="mt-0.5 text-[9px] uppercase tracking-[0.14em]">Years</span>
        </div>
      </div>

      {/* Content */}
      <div>
        <p className="mb-[22px] flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-accent-deep">
          <span className="inline-block h-px w-[26px] bg-accent-deep" />
          Request a Quotation
        </p>
        <h2 className="mb-[26px] font-serif text-[clamp(38px,4vw,58px)] font-light leading-[1.1] tracking-[-0.01em] text-ink">
          A tailored quote, <span className="italic text-accent-deep">within 24 hours.</span>
        </h2>
        <p className="mb-[34px] max-w-[460px] text-[15px] leading-[1.85] text-muted">
          Every engagement is priced to your exact risk profile — no packages, no guesswork. Tell us what you need
          protected and our team returns a clear, itemised quotation with no obligation.
        </p>
        <div className="mb-10 flex flex-col gap-4">
          {quoteBenefits.map((qb, i) => (
            <div key={i} className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-deep to-accent text-[12px] text-white">
                ✓
              </span>
              <span className="text-[14.5px] leading-[1.6] text-slate">{qb}</span>
            </div>
          ))}
        </div>
        <a
          href="#contact"
          className="inline-block bg-gradient-to-br from-accent-deep to-accent px-9 py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-white no-underline shadow-[0_10px_30px_rgba(46,64,73,0.28)] transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Request Your Quote →
        </a>
      </div>
    </section>
  );
}
