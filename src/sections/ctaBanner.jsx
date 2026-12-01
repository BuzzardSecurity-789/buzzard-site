import Link from "next/link";
import { ctaBanner } from "@/content/ctaBanner";
import { phone } from "@/content/contacts";
import { Button, Eyebrow, Reveal } from "@/components";

export default function CtaBanner() {
  return (
    <section className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto w-[min(1200px,92%)]">
        <Reveal className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[32px] border border-accent/25 bg-[radial-gradient(circle_at_85%_20%,rgb(59_110_246/0.35),transparent_45%),linear-gradient(140deg,#0f1f4d,var(--color-bg-2)_60%)] p-[clamp(2.5rem,6vw,4.5rem)] lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>{ctaBanner.eyebrow}</Eyebrow>
            <h2 className="mb-4 mt-3 text-[clamp(2rem,4vw,3.2rem)]">
              {ctaBanner.title} <span className="text-grad">{ctaBanner.accent}</span>
            </h2>
            <p className="max-w-120 text-muted">{ctaBanner.body}</p>
          </div>
          <div className="flex flex-col items-start gap-3.5">
            <Button href={ctaBanner.primaryCta.href}>{ctaBanner.primaryCta.label}</Button>
            <span className="font-mono text-sm text-muted">
              {ctaBanner.callPrefix}{" "}
              <Link href={phone.tel} className="text-text hover:text-accent">
                {phone.display}
              </Link>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
