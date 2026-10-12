import Reveal from "@/components/reveal";
import { testimonials, testimonialsHeading } from "@/content/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-white px-6 py-24 md:px-14 md:py-[130px]">
      <div className="mb-[70px] text-center">
        <p className="mb-[18px] text-[15px] font-bold uppercase tracking-[0.24em] text-accent-deep">{testimonialsHeading.eyebrow}</p>
        <h2 className="font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-ink">
          {testimonialsHeading.title}
        </h2>
      </div>
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-7 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal
            key={i}
            variant="blur"
            duration={0.85}
            delay={i * 0.1}
            className="relative flex flex-col overflow-hidden border border-accent-deep/10 bg-mist px-9 py-11"
          >
            <span className="mb-6 font-serif text-[80px] leading-[0.5] text-accent opacity-35">&ldquo;</span>
            <p className="mb-[30px] flex-1 text-[15px] leading-[1.85] text-slate">{t.quote}</p>
            <div className="flex items-center gap-3.5">
              <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2C4049,var(--color-accent))] font-serif text-[18px] text-white">
                {t.initial}
              </div>
              <div>
                <strong className="block text-[14px] font-semibold text-ink">{t.name}</strong>
                <span className="text-[12px] text-muted-2">{t.role}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
