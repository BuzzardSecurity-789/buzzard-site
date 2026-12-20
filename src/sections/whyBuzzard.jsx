import { whys, whysHeading } from "@/content/whys";
import { Icon, Reveal, SectionHeading } from "@/components";

export default function WhyBuzzard() {
  return (
    <section className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...whysHeading} />
        <Reveal className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {whys.map((w) => (
            <div key={w.title} className="bg-bg p-8 transition-colors hover:bg-panel">
              <Icon name={w.icon} className="size-5 text-muted" />
              <h3 className="mb-2 mt-6 text-lg">{w.title}</h3>
              <p className="text-[15px] text-muted">{w.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
