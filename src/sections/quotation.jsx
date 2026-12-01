import { quoteBenefits, quotation } from "@/content/quoteBenefits";
import { PageHero, Reveal } from "@/components";
import QuotationForm from "./quotationForm";

export default function Quotation() {
  return (
    <>
      <PageHero eyebrow={quotation.eyebrow} title={quotation.title} accent={quotation.accent} />
      <section className="pb-[clamp(4.5rem,9vw,7.5rem)] pt-4">
        <div className="mx-auto grid w-[min(1200px,92%)] grid-cols-1 items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="text-[17px] text-muted">{quotation.body}</p>
            <ul className="my-8 grid gap-4">
              {quoteBenefits.map((b) => (
                <li key={b} className="flex items-start gap-3.5 text-soft">
                  <span className="grid size-6.5 shrink-0 place-items-center rounded-full bg-grad text-sm font-bold text-white">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="inline-flex items-center gap-4 rounded-[20px] border border-line bg-panel px-5.5 py-4">
              <strong className="text-grad font-head text-[2.6rem] leading-none">{quotation.yearsBadge.value}</strong>
              <span className="max-w-24 text-sm leading-snug text-muted">{quotation.yearsBadge.label}</span>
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
