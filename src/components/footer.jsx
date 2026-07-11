import {
  footerBrand,
  footerSocials,
  footerColumns,
  footerCopyright,
  footerNote,
} from "@/content/footer";

export default function Footer() {
  return (
    <footer className="border-t border-accent/10 bg-ink px-6 pb-10 pt-20 md:px-14">
      <div className="mb-14 grid grid-cols-2 gap-10 md:mb-[60px] md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-12">
        <div className="col-span-2 md:col-span-1">
          <span className="mb-[18px] block font-serif text-[22px] font-semibold uppercase tracking-[0.14em] text-white">
            {footerBrand.nameLead} <span className="font-normal">{footerBrand.nameTrail}</span>{" "}
            <span className="text-[18px] font-normal tracking-[0.14em]">{footerBrand.suffix}</span>
          </span>
          <p className="max-w-[280px] text-[13px] leading-[1.8] text-white/45">
            {footerBrand.tagline}
          </p>
          <div className="mt-[26px] flex gap-3">
            {footerSocials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-[38px] w-[38px] items-center justify-center border border-white/[0.14] text-[13px] text-white/50 no-underline transition-colors hover:border-accent hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.heading}>
            <h4 className="mb-[22px] font-sans text-[11px] font-normal uppercase tracking-[0.16em] text-white/40">
              {col.heading}
            </h4>
            <div className="flex flex-col gap-[13px]">
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[13px] text-white/60 no-underline transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-7">
        <p className="text-[12px] tracking-[0.04em] text-white/30">{footerCopyright}</p>
        <p className="text-[12px] tracking-[0.04em] text-white/30">{footerNote}</p>
      </div>
    </footer>
  );
}
