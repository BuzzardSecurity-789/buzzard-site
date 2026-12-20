import { process, processHeading } from "@/content/process";
import { Reveal, SectionHeading } from "@/components";

export default function Process() {
  return (
    <section className="bg-light py-[clamp(4.5rem,9vw,7.5rem)] text-ink">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...processHeading} light />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal as="li" key={p.num} delay={i * 0.05} className="border-t border-ink/15 pt-6">
              <span className="font-mono text-sm text-ink-muted">{p.num}</span>
              <h3 className="mb-2 mt-4 text-xl">{p.title}</h3>
              <p className="text-[15px] text-ink-muted">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
