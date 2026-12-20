import { industries, industriesHeading } from "@/content/industries";
import { Icon, Reveal, SectionHeading } from "@/components";

export default function Industries() {
  return (
    <section className="bg-light py-[clamp(4.5rem,9vw,7.5rem)] text-ink">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...industriesHeading} light />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={i * 0.04} className="flex items-start gap-4 rounded-xl border border-light-2 bg-white p-6">
              <Icon name={ind.icon} className="mt-0.5 size-5 shrink-0 text-ink-muted" />
              <div>
                <h3 className="mb-1 text-lg">{ind.title}</h3>
                <p className="text-sm text-ink-muted">{ind.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
