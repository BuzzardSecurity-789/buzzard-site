import { testimonials, testimonialsHeading } from "@/content/testimonials";
import { Reveal, SectionHeading } from "@/components";

export default function Testimonials() {
  return (
    <section className="bg-light py-[clamp(4.5rem,9vw,7.5rem)] text-ink">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...testimonialsHeading} light />
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              as="figure"
              key={t.name}
              delay={i * 0.05}
              className="flex flex-col justify-between gap-8 rounded-2xl border border-light-2 bg-white p-8"
            >
              <blockquote className="text-[17px] leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-medium text-light">
                  {t.initial}
                </span>
                <div>
                  <strong className="block text-[15px] font-medium">{t.name}</strong>
                  <span className="text-sm text-ink-muted">{t.role}</span>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
