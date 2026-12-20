import Image from "next/image";
import { team, teamHeading } from "@/content/team";
import { PageHero, Reveal } from "@/components";

export default function Team() {
  return (
    <>
      <PageHero {...teamHeading} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto grid w-[min(1200px,92%)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.04} className="overflow-hidden rounded-2xl border border-line bg-panel">
              <div className="relative aspect-[4/4.4] bg-panel-2">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 290px"
                  className="object-cover object-top"
                />
              </div>
              <div className="px-6 pb-6 pt-5">
                <h3 className="text-lg">{m.name}</h3>
                <span className="text-sm text-muted">{m.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
