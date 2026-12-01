import { industries, industriesHeading } from "@/content/industries";
import { Icon, Reveal, SectionHeading } from "@/components";

export default function Industries() {
  return (
    <section className="bg-light py-[clamp(4.5rem,9vw,7.5rem)] text-ink">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...industriesHeading} center light />
        <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal
              key={ind.title}
              delay={i * 0.06}
              className="flex items-start gap-4.5 rounded-[20px] border border-light-2 bg-white p-6.5 transition duration-300 hover:-translate-y-0.75 hover:shadow-lift"
            >
              <div className="grid size-13 shrink-0 place-items-center rounded-[14px] border border-chip-line bg-chip text-ember">
                <Icon name={ind.icon} />
              </div>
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
