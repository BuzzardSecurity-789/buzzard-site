import Link from "next/link";
import { services, servicesHeading } from "@/content/services";
import { Icon, Reveal, SectionHeading } from "@/components";

export default function ServicesBento() {
  return (
    <section className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...servicesHeading} />
        <Reveal as="ul" className="border-b border-line">
          {services.map((s) => (
            <li key={s.num} className="border-t border-line">
              <Link
                href="/services"
                className="group grid gap-x-8 gap-y-2 px-2 py-8 transition-colors hover:bg-panel sm:grid-cols-[48px_1fr] sm:px-4 lg:grid-cols-[48px_1fr_1.3fr_auto]"
              >
                <span className="pt-1 font-mono text-sm text-dim">{s.num}</span>
                <h3 className="text-2xl tracking-[-0.01em]">{s.title}</h3>
                <div className="sm:col-start-2 lg:col-start-auto">
                  <p className="text-[15px] text-muted">{s.summary}</p>
                  {s.tags && <p className="mt-3 font-mono text-xs text-dim">{s.tags.join(" · ")}</p>}
                </div>
                <Icon
                  name="arrowRight"
                  className="hidden size-5 text-dim transition-colors group-hover:text-text lg:block"
                />
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
