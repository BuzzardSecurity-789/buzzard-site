import { quoteBenefits, quotation } from "@/content/quoteBenefits";
import { Icon, PageHero, Reveal } from "@/components";
import QuotationForm from "./quotationForm";

export default function Quotation() {
  return (
    <>
      <PageHero eyebrow={quotation.eyebrow} title={quotation.title} accent={quotation.accent} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto grid w-[min(1200px,92%)] grid-cols-1 items-start gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="text-[17px] text-muted">{quotation.body}</p>
            <ul className="my-8 grid gap-4">
              {quoteBenefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-text">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-accent" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="inline-flex items-center gap-4 rounded-xl border border-line bg-panel px-6 py-4">
              <strong className="font-mono text-4xl font-medium leading-none text-accent tabular-nums">{quotation.yearsBadge.value}</strong>
              <span className="max-w-28 text-sm leading-snug text-muted">{quotation.yearsBadge.label}</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <QuotationForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
