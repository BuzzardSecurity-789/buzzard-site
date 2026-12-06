import Link from "next/link";
import { contacts, contactContent } from "@/content/contacts";
import { Icon, PageHero, Reveal } from "@/components";

function ContactCard({ icon, label, value, mapUrl, mapLabel }) {
  return (
    <>
      <div className="grid size-13 shrink-0 place-items-center rounded-[14px] border border-accent/25 bg-grad-soft text-accent">
        <Icon name={icon} />
      </div>
      <div>
        <h2 className="mb-1.5 font-mono text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          {label}
        </h2>
        <p className="font-head text-lg">{value}</p>
        {mapUrl && (
          <Link
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-block text-sm text-accent"
          >
            {mapLabel}
          </Link>
        )}
      </div>
    </>
  );
}

export default function Contact() {
  const cardClass =
    "flex h-full items-start gap-5 rounded-[20px] border border-line bg-panel p-7 transition-colors duration-300 hover:border-accent/35";

  return (
    <>
      <PageHero {...contactContent} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto w-[min(1200px,92%)]">
          <div className="grid gap-4.5 sm:grid-cols-2">
            {contacts.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06}>
                {c.href ? (
                  <Link
                    href={c.href}
                    className={cardClass}
                    {...(c.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <ContactCard {...c} />
                  </Link>
                ) : (
                  <div className={cardClass}>
                    <ContactCard {...c} />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-4.5 h-90 overflow-hidden rounded-[20px] border border-line">
            <iframe
              loading="lazy"
              title={contactContent.mapTitle}
              src={contactContent.mapEmbed}
              className="size-full border-0"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
