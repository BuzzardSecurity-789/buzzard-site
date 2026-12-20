import Reveal from "@/components/reveal";
import Eyebrow from "@/components/eyebrow";

export default function PageHero({ eyebrow, title, accent, body }) {
  return (
    <section className="pb-16 pt-40">
      <Reveal className="mx-auto w-[min(1200px,92%)]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="my-4 max-w-225 text-[clamp(2.5rem,5.6vw,4rem)] tracking-[-0.03em]">
          {title} {accent && <span className="text-muted">{accent}</span>}
        </h1>
        {body && <p className="max-w-150 text-lg text-muted">{body}</p>}
      </Reveal>
    </section>
  );
}
