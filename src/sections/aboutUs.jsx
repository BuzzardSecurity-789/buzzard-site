import Image from "next/image";
import { aboutHero, ceo, ceoMessage } from "@/content/about";
import { Eyebrow, PageHero, Reveal } from "@/components";

export default function AboutUs() {
  return (
    <>
      <PageHero {...aboutHero} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto grid w-[min(1200px,92%)] grid-cols-1 items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal as="aside" className="overflow-hidden rounded-[28px] border border-line bg-panel lg:sticky lg:top-28">
            <div className="relative aspect-[4/4.6] bg-linear-160 from-feature to-bg">
              <Image src={ceo.photo} alt={ceo.photoAlt} fill sizes="(max-width: 1024px) 92vw, 520px" className="object-cover object-top" />
            </div>
            <div className="p-6">
              <strong className="block font-head text-xl">{ceo.name}</strong>
              <span className="text-[15px] text-muted">{ceo.role}</span>
            </div>
          </Reveal>

          <Reveal as="article" delay={0.1}>
            <Eyebrow>{ceoMessage.eyebrow}</Eyebrow>
            <div className="mb-8 mt-6 flex flex-wrap gap-2.5">
              {ceoMessage.pillars.map((p) => (
                <span key={p} className="rounded-full border border-accent/25 bg-grad-soft px-4 py-2 font-head text-[15px] font-medium">
                  {p}
                </span>
              ))}
            </div>
            {ceoMessage.paragraphs.map((parts, i) => (
              <p key={i} className="mb-5 text-[17px] text-soft">
                {parts.map((part, j) => (typeof part === "string" ? part : <strong key={j} className="text-text">{part.strong}</strong>))}
              </p>
            ))}
            <div className="mt-8 border-t border-line pt-6">
              <strong className="font-head text-xl">{ceo.name}</strong>
              <span className="block text-[15px] text-muted">{ceo.fullRole}</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
