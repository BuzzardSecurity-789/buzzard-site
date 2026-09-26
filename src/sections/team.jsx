import Image from "next/image";
import Reveal from "@/components/reveal";
import { team, teamHeading, portraitPlaceholder } from "@/content/team";

export default function Team() {
  return (
    <section id="team" className="bg-mist px-6 py-24 md:px-14 md:py-[130px]">
      <div className="mb-[70px] text-center">
        <p className="mb-[18px] text-[11px] uppercase tracking-[0.24em] text-accent-deep">{teamHeading.eyebrow}</p>
        <h2 className="font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-ink">
          {teamHeading.title}
        </h2>
      </div>
      <div className="mx-auto grid max-w-[1040px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => (
          <Reveal
            key={m.name}
            variant="flip"
            duration={0.8}
            delay={i * 0.1}
            className="relative overflow-hidden border border-accent-deep/[0.12] bg-white transition-colors hover:border-accent"
          >
            <div className="relative flex h-[220px] items-end overflow-hidden  p-4">
              {m.photo ? (
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              ) : (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.04)_0_2px,transparent_2px_20px)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[70px] font-light text-white/[0.16]"
                  >
                    {m.initials}
                  </div>
                  <span className="relative font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/45">
                    {portraitPlaceholder}
                  </span>
                </>
              )}
            </div>
            <div className="p-6">
              <h3 className="mb-[5px] font-serif text-[21px] font-normal text-ink">{m.name}</h3>
              <span className="text-[11.5px] uppercase tracking-[0.08em] text-accent-deep">{m.role}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
