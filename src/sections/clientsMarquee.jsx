import Image from "next/image";
import { clients, clientsHeading } from "@/content/clients";

export default function ClientsMarquee() {
  return (
    <section className="border-y border-line bg-bg-2 py-12">
      <div className="mx-auto w-[min(1200px,92%)]">
        <p className="mb-7 text-center font-mono text-sm font-semibold uppercase tracking-[0.14em] text-muted">
          {clientsHeading}
        </p>
        <div className="mask-fade-x group overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-18 group-hover:[animation-play-state:paused]">
            {[...clients, ...clients, ...clients, ...clients].map((src, i) => (
              <Image
                key={i}
                src={src}
                width={160}
                height={60}
                alt={`Buzzard Security client logo ${(i % clients.length) + 1}`}
                aria-hidden={i >= clients.length || undefined}
                className="h-10 w-auto opacity-45 brightness-0 invert transition-opacity hover:opacity-100"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
