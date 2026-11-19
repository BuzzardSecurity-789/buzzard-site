import { clients, clientsHeading } from "@/content/clients";
import Image from "next/image"
export default function ClientsMarquee() {
  
  return (
    <section className="overflow-hidden border-b border-accent-deep/10 bg-mist px-6 py-[52px] md:px-14">
      <p className="mb-8.5 text-center text-lg font-bold uppercase tracking-[0.22em] text-muted-2">
        {clientsHeading}
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max items-center gap-[72px] animate-marquee">
          {[...clients,...clients,...clients].map((item, i) => (
            <Image
             key={i}
             height={100}
             width={200}
             src={item}
             alt={`Buzzard Security client logo ${(i % clients.length) + 1}`}
             aria-hidden={i >= clients.length || undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
