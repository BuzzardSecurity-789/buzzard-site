import Image from "next/image";
import { navLinks, navCta, navBrand } from "@/content/navLinks";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-[100] flex h-[76px] items-center justify-between  bg-[#122026]/95 px-5 backdrop-blur-[14px] md:px-14">
      <div className="flex items-center gap-3 md:gap-3.5">
        <Image
          src={navBrand.logo.src}
          alt={navBrand.logo.alt}
          width={64}
          height={64}
          priority
          className="h-11 w-11 shrink-0 rounded-full border border-white object-cover md:h-16 md:w-16"
        />
        <span className="font-serif text-base font-semibold uppercase tracking-[0.14em] text-white sm:text-lg md:text-[23px]">
          {navBrand.nameLead} <span className="font-normal">{navBrand.nameTrail}</span>{" "}
          <span className="hidden text-[0.78em] font-normal tracking-[0.14em] sm:inline">
            {navBrand.suffix}
          </span>
        </span>
      </div>

      <div className="flex items-center gap-4 md:gap-9">
        <a
          href={navCta.href}
          className="cursor-pointer whitespace-nowrap bg-gradient-to-br from-accent-deep to-accent px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white no-underline shadow-[0_6px_20px_rgba(46,64,73,0.35)] transition hover:brightness-110 md:px-[26px] md:py-3 md:text-[12px]"
        >
          {navCta.label}
        </a>
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="hidden text-[12px] font-normal uppercase tracking-[0.12em] text-white/[0.66] no-underline transition-colors hover:text-white md:inline-block"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
