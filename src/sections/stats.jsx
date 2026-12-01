import { stats, statsHeading } from "@/content/stats";
import { CountUp, Reveal, SectionHeading } from "@/components";

export default function Stats() {
  return (
    <section className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...statsHeading} />
        <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="rounded-[20px] border border-line bg-panel p-8">
              <strong className="block font-head text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-none">
                {s.count ? <CountUp to={s.count} className="text-grad" /> : s.stat}
              </strong>
              <h4 className="mb-1 mt-3.5 text-base">{s.label}</h4>
              <p className="text-sm text-muted">{s.sub}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
