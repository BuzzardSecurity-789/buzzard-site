import Reveal from "@/components/reveal";
import { industries, industriesHeading } from "@/content/industries";

export default function Industries() {
  return (
    <section className="bg-[linear-gradient(180deg,#F1F4F5_0%,#EEF1F2_100%)] px-6 py-24 md:px-14 md:py-[130px]">
      <div className="mb-[70px] text-center">
        <p className="mb-[18px] text-[11px] uppercase tracking-[0.24em] text-accent-deep">{industriesHeading.eyebrow}</p>
        <h2 className="font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-ink">
          {industriesHeading.title}
        </h2>
      </div>
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind, i) => (
          <Reveal
            key={ind.title}
            variant="slideR"
            duration={0.7}
            delay={i * 0.1}
            className="relative flex items-center gap-5 overflow-hidden border border-accent-deep/[0.12] bg-white px-[34px] py-[38px] transition hover:border-accent hover:shadow-[0_16px_40px_rgba(46,64,73,0.08)]"
          >
            <div className="h-[46px] w-1 shrink-0 rounded bg-[linear-gradient(180deg,var(--color-accent-deep),var(--color-accent))]" />
            <div>
              <h3 className="mb-1 font-serif text-[22px] font-normal text-ink">{ind.title}</h3>
              <p className="text-[13.5px] leading-[1.6] text-muted">{ind.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
