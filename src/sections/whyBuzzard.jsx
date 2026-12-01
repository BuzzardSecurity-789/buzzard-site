import { whys, whysHeading } from "@/content/whys";
import { Icon, Reveal, SectionHeading } from "@/components";

export default function WhyBuzzard() {
  return (
    <section className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...whysHeading} />
        <Reveal className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {whys.map((w) => (
            <div key={w.title} className="bg-bg p-9 transition-colors duration-300 hover:bg-panel">
              <div className="mb-5 grid size-13 place-items-center rounded-[14px] border border-accent/25 bg-grad-soft text-accent">
                <Icon name={w.icon} />
              </div>
              <h3 className="mb-2.5 text-xl">{w.title}</h3>
              <p className="text-[15px] text-muted">{w.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
