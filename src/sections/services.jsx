import Reveal from "@/components/reveal";
import { services, servicesHeading } from "@/content/services";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[linear-gradient(180deg,#F1F4F5_0%,#EEF1F2_100%)] px-6 py-24 md:px-14 md:py-[130px]"
    >
      <div className="mb-[70px] text-center">
        <p className="mb-[18px] text-[11px] uppercase tracking-[0.24em] text-accent-deep">{servicesHeading.eyebrow}</p>
        <h2 className="font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-ink">
          {servicesHeading.title}
        </h2>
      </div>
      <div className="mx-auto grid max-w-[940px] grid-cols-1 gap-6 sm:grid-cols-2">
        {services.map((s, i) => (
          <Reveal
            key={s.num}
            variant="rise"
            duration={0.75}
            delay={i * 0.1}
            className="relative overflow-hidden border border-accent-deep/[0.12] bg-white px-11 py-[50px] transition hover:border-accent hover:shadow-[0_20px_50px_rgba(78,116,132,0.1)]"
          >
            <div className="absolute left-0 top-0 h-[3px] w-14 bg-gradient-to-r from-accent-deep to-accent" />
            <div className="mb-[26px] bg-gradient-to-br from-accent-deep to-accent bg-clip-text font-serif text-[32px] font-medium text-transparent">
              {s.num}
            </div>
            <h3 className="mb-3.5 font-serif text-[27px] font-normal text-ink">{s.title}</h3>
            <p className="text-[14px] leading-[1.8] text-muted">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
