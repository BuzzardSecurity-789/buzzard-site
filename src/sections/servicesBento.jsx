import Link from "next/link";
import { services, servicesHeading } from "@/content/services";
import { Icon, Reveal, SectionHeading } from "@/components";

const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];

export default function ServicesBento() {
  return (
    <section className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...servicesHeading} />
        <div className="grid grid-cols-1 gap-4.5 lg:grid-cols-6">
          {services.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.08} className={spans[i]}>
              <Link
                href="/services"
                className={`group relative block h-full overflow-hidden rounded-[20px] border p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/35 ${
                  i === 0 ? "border-accent/20 bg-linear-160 from-feature from-0% to-panel to-60%" : "border-line bg-panel"
                }`}
              >
                <span className="font-mono text-xs text-dim">{s.num}</span>
                <span className="absolute right-6.5 top-6.5 grid size-10 place-items-center rounded-full border border-line-2 transition duration-300 group-hover:-rotate-45 group-hover:bg-grad group-hover:text-white">
                  →
                </span>
                <div className="my-5 grid size-13 place-items-center rounded-[14px] border border-accent/25 bg-grad-soft text-accent">
                  <Icon name={s.icon} />
                </div>
                <h3 className={`mb-3 ${i === 0 ? "text-[2rem]" : "text-[1.45rem]"}`}>{s.title}</h3>
                <p className="text-[15px] text-muted">{s.summary}</p>
                {s.tags && (
                  <div className="mt-5.5 flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-line-2 px-3 py-1.5 text-xs text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
