import Image from "next/image";
import Link from "next/link";
import { footerBrand, footerColumns, footerCopyright, footerNote } from "@/content/footer";
import { navBrand } from "@/content/navLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-footer pb-8 pt-18">
      <div className="mx-auto w-[min(1200px,92%)]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={navBrand.logo.src}
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full bg-grad object-cover"
              />
              <span className="font-head text-[15px] font-bold uppercase leading-tight tracking-[0.06em]">
                {footerBrand.name}
                <small className="block font-mono text-[10px] font-medium tracking-[0.2em] text-muted">
                  {footerBrand.suffix}
                </small>
              </span>
            </Link>
            <p className="mt-5 max-w-85 text-[15px] text-muted">{footerBrand.tagline}</p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h5 className="mb-4.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-dim">
                {col.heading}
              </h5>
              <ul className="grid gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[15px] text-soft transition-colors hover:text-accent">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[13px] text-dim">
          <span>
            © {new Date().getFullYear()} {footerCopyright}
          </span>
          <span>{footerNote}</span>
        </div>
      </div>
    </footer>
  );
}
