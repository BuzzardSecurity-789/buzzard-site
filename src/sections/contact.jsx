import Link from "next/link";
import { contacts, contactContent } from "@/content/contacts";
import { Icon, PageHero, Reveal } from "@/components";

function ContactCard({ icon, label, value, mapUrl, mapLabel }) {
  return (
    <>
      <div className="grid size-12 shrink-0 place-items-center rounded-lg border border-line bg-panel-2 text-muted">
        <Icon name={icon} className="size-5" />
      </div>
      <div>
        <h2 className="mb-1 text-sm text-dim">
          {label}
        </h2>
        <p className="text-lg">{value}</p>
        {mapUrl && (
          <Link
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm text-muted underline underline-offset-4 transition-colors hover:text-text"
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
    "flex h-full items-start gap-5 rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-line-2 hover:bg-panel-2";

  return (
    <>
      <PageHero {...contactContent} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto w-[min(1200px,92%)]">
          <div className="grid gap-4 sm:grid-cols-2">
            {contacts.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.04}>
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
          <Reveal className="mt-4 h-90 overflow-hidden rounded-2xl border border-line">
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
