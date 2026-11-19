import Reveal from "@/components/reveal";
import { whys, whysHeading } from "@/content/whys";

export default function WhyBuzzard() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-24 md:px-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(78,116,132,0.22)_0%,transparent_70%)]"
      />
      <div className="relative">
        <div className="mb-17.5 text-center">
          <p className="mb-4.5 text-[11px] uppercase tracking-[0.24em] text-accent">{whysHeading.eyebrow}</p>
          <h2 className="font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-white">
            {whysHeading.title}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-px border border-accent/[0.12] bg-accent/[0.12] sm:grid-cols-2 lg:grid-cols-3">
          {whys.map((w, i) => (
            <Reveal
              key={w.num}
              variant="zoom"
              duration={0.7}
              delay={i * 0.1}
              className="relative overflow-hidden bg-ink px-9 py-11 transition-colors hover:bg-[#283a43]"
            >
              <div className="mb-5 font-mono text-[12px] tracking-[0.14em] text-accent">{w.num}</div>
              <h3 className="mb-3 font-serif text-[23px] font-normal text-white">{w.title}</h3>
              <p className="text-[14px] leading-[1.75] text-white/50">{[].concat(w.body).join(" ")}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
