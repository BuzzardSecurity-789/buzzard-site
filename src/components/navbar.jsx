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

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-[min(1200px,92%)] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Buzzard Security home">
          <Image
            src={navBrand.logo.src}
            alt={navBrand.logo.alt}
            width={36}
            height={36}
            priority
            className="size-9 shrink-0 rounded-full object-cover"
          />
          <span className="text-base font-medium leading-tight">
            {navBrand.name}
            <small className="block font-mono text-xs text-dim">{navBrand.suffix}</small>
          </span>
        </Link>

        <ul className="hidden h-full items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href} className="h-full">
              <Link
                href={link.href}
                className={`flex h-full items-center border-b-2 pt-0.5 text-sm transition-colors ${
                  pathname === link.href ? "border-accent text-text" : "border-transparent text-muted hover:text-text"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Button href={navCta.href} size="sm" className="max-md:hidden">
          {navCta.label}
        </Button>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid size-10 cursor-pointer place-items-center rounded-lg border border-line-2 md:hidden"
        >
          <Icon name={menuOpen ? "close" : "menu"} className="size-5" />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-1 border-t border-line bg-bg px-[4%] py-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-4 py-3 ${pathname === link.href ? "bg-panel text-text" : "text-muted"}`}
              >
                {link.label}
              </Link>
            ))}
            <Button href={navCta.href} onClick={() => setMenuOpen(false)} className="mt-2">
              {navCta.label}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
