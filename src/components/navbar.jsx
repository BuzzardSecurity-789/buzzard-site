"use client";

import { useState } from "react";
import Image from "next/image";
import { navLinks, navCta, navBrand } from "@/content/navLinks";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="z-100 flex h-19 items-center justify-between bg-color-ink px-5 backdrop-blur-[14px] md:px-14">
      <div className="flex items-center gap-3 md:gap-3.5">
        <Link href="/" aria-label="Buzzard Security home">
        <Image
          src={navBrand.logo.src}
          alt={navBrand.logo.alt}
          width={64}
          height={64}
          priority
          className="h-11 w-11 shrink-0 rounded-full  object-cover md:h-16 md:w-16"
        />
        </Link>
        <Link href="/" className="font-serif text-base font-semibold uppercase tracking-[0.14em] text-white no-underline sm:text-lg md:text-[23px]">
          {navBrand.nameLead} <span className="font-normal">{navBrand.nameTrail}</span>{" "}
          <span className="hidden text-[0.78em] font-normal tracking-[0.14em] sm:inline">
            {navBrand.suffix}
          </span>
        </Link>
      </div>

      <div className="hidden items-center gap-9 md:flex">
        
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-[14px] font-medium uppercase tracking-[0.12em] text-white/66 no-underline transition-colors hover:text-white"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href={navCta.href}
          className="cursor-pointer whitespace-nowrap bg-linear-to-br from-accent-deep to-accent px-6.5 py-3 text-[12px] font-semibold uppercase tracking-widest text-white no-underline shadow-[0_6px_20px_rgba(46,64,73,0.35)] transition hover:brightness-110"
        >
          {navCta.label}
        </Link>
        
      </div>

      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 text-white md:hidden"
      >
        <span className="h-0.5 w-6 bg-white" />
        <span className="h-0.5 w-6 bg-white" />
        <span className="h-0.5 w-6 bg-white" />
      </button>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full flex flex-col gap-1 bg-[#122026]/95 px-5 pb-5 pt-2 backdrop-blur-[14px] md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-[13px] font-normal uppercase tracking-[0.12em] text-white/66 no-underline transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={navCta.href}
            onClick={() => setMenuOpen(false)}
            className="mt-2 cursor-pointer whitespace-nowrap bg-linear-to-br from-accent-deep to-accent px-6 py-3 text-center text-[12px] font-semibold uppercase tracking-widest text-white no-underline shadow-[0_6px_20px_rgba(46,64,73,0.35)] transition hover:brightness-110"
          >
            {navCta.label}
          </Link>
        </div>
      )}
    </nav>
  );
}
