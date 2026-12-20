import Image from "next/image";
import { aboutHero, ceo, ceoMessage } from "@/content/about";
import { Eyebrow, Icon, PageHero, Reveal } from "@/components";

export default function AboutUs() {
  return (
    <>
      <PageHero {...aboutHero} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto grid w-[min(1200px,92%)] grid-cols-1 items-start gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal as="aside" className="overflow-hidden rounded-2xl border border-line bg-panel lg:sticky lg:top-24">
            <div className="relative aspect-[4/4.6] bg-panel-2">
              <Image src={ceo.photo} alt={ceo.photoAlt} fill sizes="(max-width: 1024px) 92vw, 520px" className="object-cover object-top" />
            </div>
            <div className="p-6">
              <strong className="block text-lg font-medium">{ceo.name}</strong>
              <span className="text-sm text-muted">{ceo.role}</span>
            </div>
          </Reveal>

          <Reveal as="article" delay={0.05}>
            <Eyebrow>{ceoMessage.eyebrow}</Eyebrow>
            <ul className="mb-8 mt-6 grid gap-x-6 gap-y-3 border-y border-line py-6 sm:grid-cols-2">
              {ceoMessage.pillars.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15px]">
                  <Icon name="check" className="size-4 shrink-0 text-accent" />
                  {p}
                </li>
              ))}
            </ul>
            {ceoMessage.paragraphs.map((parts, i) => (
              <p key={i} className="mb-5 text-[17px] text-muted">
                {parts.map((part, j) => (typeof part === "string" ? part : <strong key={j} className="font-medium text-text">{part.strong}</strong>))}
              </p>
            ))}
            <div className="mt-8 border-t border-line pt-6">
              <strong className="text-lg font-medium">{ceo.name}</strong>
              <span className="block text-sm text-muted">{ceo.fullRole}</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
