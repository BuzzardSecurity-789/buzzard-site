import Image from "next/image";
import { clients, clientsHeading } from "@/content/clients";

export default function ClientsMarquee() {
  return (
    <section className="border-y border-line bg-bg-2 py-12">
      <div className="mx-auto w-[min(1200px,92%)]">
        <p className="mb-8 text-center text-sm text-dim">{clientsHeading}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
          {clients.map((src, i) => (
            <Image
              key={src}
              src={src}
              width={160}
              height={60}
              alt={`Buzzard Security client logo ${i + 1}`}
              className="h-10 w-auto opacity-60 brightness-0 invert"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
