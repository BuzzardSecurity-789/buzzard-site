import Link from "next/link";
import { ctaBanner } from "@/content/ctaBanner";
import { phone } from "@/content/contacts";
import { Button, Eyebrow, Reveal } from "@/components";

export default function CtaBanner() {
  return (
    <section className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="mx-auto w-[min(1200px,92%)]">
        <Reveal className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-line-2 bg-panel p-[clamp(2rem,5vw,4rem)] lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>{ctaBanner.eyebrow}</Eyebrow>
            <h2 className="mb-4 mt-4 text-[clamp(2rem,4vw,3rem)] tracking-[-0.02em]">
              {ctaBanner.title} <span className="text-muted">{ctaBanner.accent}</span>
            </h2>
            <p className="max-w-120 text-muted">{ctaBanner.body}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <Button href={ctaBanner.primaryCta.href}>{ctaBanner.primaryCta.label}</Button>
            <span className="text-sm text-dim">
              {ctaBanner.callPrefix}{" "}
              <Link href={phone.tel} className="font-mono text-text transition-colors hover:text-accent">
                {phone.display}
              </Link>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
