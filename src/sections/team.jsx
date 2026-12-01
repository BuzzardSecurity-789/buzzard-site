import Image from "next/image";
import { team, teamHeading } from "@/content/team";
import { PageHero, Reveal } from "@/components";

export default function Team() {
  return (
    <>
      <PageHero {...teamHeading} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto grid w-[min(1200px,92%)] gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal
              key={m.name}
              delay={i * 0.06}
              className="group overflow-hidden rounded-[20px] border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-accent/35"
            >
              <div className="relative aspect-[4/4.3] overflow-hidden bg-linear-160 from-panel-2 to-bg">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 290px"
                  className="object-cover object-top grayscale-25 transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="px-5.5 pb-6 pt-5">
                <h3 className="text-lg">{m.name}</h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">{m.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
