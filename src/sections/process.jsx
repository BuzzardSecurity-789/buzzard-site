import Reveal from "@/components/reveal";
import { process, processHeading } from "@/content/process";

export default function Process() {
  return (
    <section className="bg-white px-6 py-24 md:px-14 md:py-[130px]">
      <div className="mb-[70px] text-center">
        <p className="mb-[18px] text-[15px] font-bold uppercase tracking-[0.24em] text-accent-deep">{processHeading.eyebrow}</p>
        <h2 className="font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-ink">
          {processHeading.title}
        </h2>
      </div>
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {process.map((p, i) => (
          <Reveal key={p.num} variant="slideL" duration={0.7} delay={i * 0.1} className="relative px-7">
            <div className="mb-6 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[linear-gradient(150deg,var(--color-accent-deep),var(--color-accent))]  text-[24px] font-medium text-white shadow-[0_10px_24px_rgba(46,64,73,0.22)]">
              {p.num}
            </div>
            <h3 className="mb-3 font-serif text-[23px] font-normal text-ink">{p.title}</h3>
            <p className="text-[15px]  leading-[1.75] text-muted">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
