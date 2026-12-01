"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, navCta, navBrand } from "@/content/navLinks";
import Button from "@/components/button";
import Icon from "@/components/icons";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href) =>
    `rounded-full px-4 py-2 text-sm transition-colors ${
      pathname === href ? "bg-white/[0.06] text-text" : "text-muted hover:bg-white/[0.06] hover:text-text"
    }`;

  return (
    <header className="fixed inset-x-0 top-4 z-50">
      <div className="mx-auto w-[min(1200px,92%)]">
        <nav className="flex items-center justify-between gap-4 rounded-full border border-line bg-panel/70 py-2 pl-4 pr-2 backdrop-blur-xl backdrop-saturate-150">
          <Link href="/" className="flex items-center gap-3" aria-label="Buzzard Security home">
            <Image
              src={navBrand.logo.src}
              alt={navBrand.logo.alt}
              width={40}
              height={40}
              priority
              className="size-10 shrink-0 rounded-full bg-grad object-cover"
            />
            <span className="font-head text-[15px] font-bold uppercase leading-tight tracking-[0.06em]">
              {navBrand.name}
              <small className="block font-mono text-[10px] font-medium tracking-[0.2em] text-muted">
                {navBrand.suffix}
              </small>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Button href={navCta.href} className="px-5 py-3 text-sm max-md:hidden">
            {navCta.label}
          </Button>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid size-10.5 cursor-pointer place-items-center rounded-full border border-line-2 md:hidden"
          >
            <Icon name={menuOpen ? "close" : "menu"} className="size-4.5" />
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-2.5 grid gap-1 rounded-3xl border border-line bg-panel/95 p-4 md:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-4 py-3.5 ${pathname === link.href ? "bg-white/[0.06] text-text" : "text-muted"}`}
                >
                  {link.label}
                </Link>
              ))}
              <Button href={navCta.href} onClick={() => setMenuOpen(false)} className="mt-1.5">
                {navCta.label}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
