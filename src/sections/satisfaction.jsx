import Reveal from "@/components/reveal";
import { satisfaction } from "@/content/satisfaction";

export default function Satisfaction() {
  return (
    <section className="border-t border-accent-deep/[0.08] bg-[linear-gradient(125deg,#F1F4F5_0%,#E3E7E9_100%)] px-6 py-[110px] md:px-14">
      <div className="mx-auto max-w-[1100px] text-center">
        <div className="mb-[18px] flex items-center justify-center gap-1 text-[22px] tracking-[0.1em] text-accent">
          ★★★★★
        </div>
        <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-accent-deep">Client Satisfaction</p>
        <h2 className="mx-auto max-w-[760px] font-serif text-[clamp(34px,4vw,54px)] font-light leading-[1.1] text-ink">
          Trusted, retained, and recommended.
        </h2>
        <p className="mx-auto mt-[22px] max-w-[520px] text-[15px] leading-[1.8] text-muted">
          The numbers our clients keep coming back for — a record built on consistency, discretion, and results.
        </p>
      </div>
      <div className="mx-auto mt-16 grid max-w-[1100px] grid-cols-2 gap-7 lg:grid-cols-4">
        {satisfaction.map((st, i) => (
          <Reveal
            key={st.label}
            variant="pop"
            duration={0.7}
            delay={i * 0.1}
            className="border border-accent-deep/10 bg-white px-7 py-10 text-center shadow-[0_14px_40px_rgba(78,116,132,0.06)]"
          >
            <div className="bg-gradient-to-br from-accent-deep to-accent bg-clip-text font-serif text-[58px] font-normal leading-none text-transparent">
              {st.stat}
            </div>
            <div className="mt-3.5 text-[13px] font-medium tracking-[0.06em] text-body">{st.label}</div>
            <div className="mt-2 text-[12.5px] leading-[1.6] text-muted-2">{st.sub}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
