import { contacts, contactContent } from "@/content/contacts";
import Image from "next/image";
import Icon from "@/components/icons";
import Link from "next/link";

const contactIcons = {
  whatsapp: (
    <Link
      href="https://wa.me/923334054012"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Buzzard Security on WhatsApp"
    >
      <Icon name="whatsapp" className="text-[40px] text-[#25D366]" />
    </Link>
  ),
  gmail: (
    <Link href="mailto:buzzardlahore@gmail.com" aria-label="Email Buzzard Security">
      <Image src="/images/gmail.webp" height={50} width={40} alt="" />
    </Link>
  ),
  headOffice: (
    <Image src="/images/headOffice.png" height={50} width={60} alt="" />
  ),
  subOffice: (
    <Image src="/images/subOffice.jpg" height={50} width={60} alt="" />
  ),
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="flex flex-wrap items-start gap-14 bg-white px-6 py-24 md:px-14 md:py-[130px] lg:gap-[88px]"
    >
      <div className="w-full max-w-[1000px]">
        <p className="mb-[18px] text-[11px] uppercase tracking-[0.24em] text-accent-deep">
          {contactContent.eyebrow}
        </p>
        <h1 className="mb-6 font-serif text-[clamp(38px,4vw,56px)] font-light leading-[1.1] text-ink">
          {contactContent.title}
        </h1>
        <p className="mb-11 max-w-[440px] text-[15px] leading-[1.85] text-muted">
          {contactContent.body}
        </p>
        <div className="flex flex-wrap gap-[18px]">
          {contacts.map((ct, idx) => (
            <div
              key={idx}
              className="flex w-full items-center gap-[18px] border border-accent-deep/10 bg-mist px-6 py-[22px] sm:w-[calc(50%-9px)]"
            >
              {contactIcons[ct.icon] ? (
                <div className="shrink-0 transition-transform duration-200 hover:translate-y-2">
                  {contactIcons[ct.icon]}
                </div>
              ) : (
                <div className="w-7 font-mono text-[11px] tracking-[0.1em] text-accent-deep">
                  {ct.num}
                </div>
              )}
              <div>
                <strong className="mb-[3px] block text-[15px] font-bold uppercase tracking-[0.04em] text-ink">
                  {ct.label}
                </strong>
                <span className="text-[15px]">{ct.value}</span>
                {ct.mapUrl && (
                  <Link
                    href={ct.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-center gap-1 text-[13px] text-accent-deep underline underline-offset-4 transition hover:text-accent"
                  >
                    <Icon name="mapPin" />
                    {ct.mapLabel}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
