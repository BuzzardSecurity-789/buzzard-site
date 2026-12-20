import Reveal from "@/components/reveal";
import Eyebrow from "@/components/eyebrow";

export default function SectionHeading({ eyebrow, title, accent, body, center = false, light = false, as: Heading = "h2" }) {
  return (
    <Reveal className={`mb-12 max-w-180 ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <Heading className="mb-4 mt-4 text-[clamp(2rem,4.4vw,3rem)] tracking-[-0.02em]">
        {title} {accent && <span className={light ? "text-ink-muted" : "text-muted"}>{accent}</span>}
      </Heading>
      {body && <p className={`text-lg ${light ? "text-ink-muted" : "text-muted"}`}>{body}</p>}
    </Reveal>
  );
}
