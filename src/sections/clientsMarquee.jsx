import { clients, clientsHeading } from "@/content/clients";

export default function ClientsMarquee() {
  
  return (
    <section className="overflow-hidden border-b border-accent-deep/10 bg-mist px-6 py-[52px] md:px-14">
      <p className="mb-[34px] text-center text-base uppercase tracking-[0.22em] text-muted-2">
        {clientsHeading}
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max items-center gap-[72px] animate-marquee">
          {clients.map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-serif text-[19px] font-semibold uppercase tracking-[0.1em] text-muted"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
