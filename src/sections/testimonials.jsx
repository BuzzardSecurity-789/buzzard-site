import { testimonials, testimonialsHeading } from "@/content/testimonials";
import { Reveal, SectionHeading } from "@/components";

export default function Testimonials() {
  return (
    <section className="bg-light py-[clamp(4.5rem,9vw,7.5rem)] text-ink">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...testimonialsHeading} center light />
        <div className="grid gap-4.5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.1}
              className="flex flex-col justify-between gap-6.5 rounded-[20px] border border-dashed border-light-2 bg-white p-8"
            >
              <div>
                <span className="text-grad block font-head text-6xl leading-[0.6]">&ldquo;</span>
                <p className="mt-5 italic text-ink-muted">{t.quote}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink font-head font-semibold text-accent">
                  {t.initial}
                </span>
                <div>
                  <strong className="block text-[15px]">{t.name}</strong>
                  <span className="text-[13px] text-ink-muted">{t.role}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
