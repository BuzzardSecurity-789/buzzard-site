import Image from "next/image";
import Link from "next/link";
import { footerBrand, footerColumns, footerCopyright, footerNote } from "@/content/footer";
import { navBrand } from "@/content/navLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-footer pb-8 pt-16">
      <div className="mx-auto w-[min(1200px,92%)]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src={navBrand.logo.src} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
              <span className="text-base font-medium leading-tight">
                {footerBrand.name}
                <small className="block font-mono text-xs text-dim">{footerBrand.suffix}</small>
              </span>
            </Link>
            <p className="mt-6 max-w-85 text-[15px] text-muted">{footerBrand.tagline}</p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h5 className="mb-4 text-sm font-medium text-text">{col.heading}</h5>
              <ul className="grid gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[15px] text-muted transition-colors hover:text-text">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-dim">
          <span>
            © {new Date().getFullYear()} {footerCopyright}
          </span>
          <span>{footerNote}</span>
        </div>
      </div>
    </footer>
  );
}
