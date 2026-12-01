import Reveal from "@/components/reveal";
import Eyebrow from "@/components/eyebrow";

export default function PageHero({ eyebrow, title, accent, body }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-30 -top-50 size-150 rounded-full bg-[radial-gradient(circle,rgb(59_110_246/0.22),transparent_60%)]"
      />
      <Reveal className="relative mx-auto w-[min(1200px,92%)]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="my-4 max-w-225 text-[clamp(2.6rem,6vw,4.6rem)]">
          {title} {accent && <span className="text-grad">{accent}</span>}
        </h1>
        {body && <p className="max-w-155 text-lg text-muted">{body}</p>}
      </Reveal>
    </section>
  );
}
