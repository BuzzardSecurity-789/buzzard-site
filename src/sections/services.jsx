import { services, servicesPageHero, enquireLabel } from "@/content/services";
import { navCta } from "@/content/navLinks";
import { Button, PageHero, Reveal } from "@/components";

export default function Services() {
  return (
    <>
      <PageHero {...servicesPageHero} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto grid w-[min(1200px,92%)] gap-4.5">
          {services.map((s, i) => (
            <Reveal
              key={s.num}
              delay={i * 0.06}
              className="grid items-center gap-x-8 gap-y-3 rounded-[20px] border border-line bg-panel p-8 transition-colors duration-300 hover:border-accent/35 sm:grid-cols-[70px_1fr] lg:grid-cols-[90px_1fr_1fr_auto]"
            >
              <span className="text-grad font-head text-[2.6rem] font-bold">{s.num}</span>
              <h2 className="text-[1.6rem]">{s.title}</h2>
              <p className="text-[15px] text-muted sm:col-start-2 lg:col-start-auto">{s.body}</p>
              <Button href={navCta.href} variant="ghost" className="justify-self-start sm:col-start-2 lg:col-start-auto">
                {enquireLabel}
              </Button>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
