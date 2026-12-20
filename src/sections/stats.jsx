import { stats, statsHeading } from "@/content/stats";
import { CountUp, Reveal, SectionHeading } from "@/components";

export default function Stats() {
  return (
    <section className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...statsHeading} />
        <Reveal as="dl" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="bg-bg p-8">
              <dd className={`font-mono text-[clamp(2.5rem,4vw,3.25rem)] font-medium leading-none tabular-nums ${i === 0 ? "text-accent" : "text-text"}`}>
                {s.count ? <CountUp to={s.count} /> : s.stat}
              </dd>
              <dt className="mt-4 text-base font-medium">{s.label}</dt>
              <p className="mt-1 text-sm text-dim">{s.sub}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
