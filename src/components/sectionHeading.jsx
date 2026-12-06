import Reveal from "@/components/reveal";
import Eyebrow from "@/components/eyebrow";

export default function SectionHeading({ eyebrow, title, accent, body, center = false, light = false, as: Heading = "h2" }) {
  return (
    <Reveal className={`mb-13 max-w-180 ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <Heading className="mb-5 mt-4 text-[clamp(2.25rem,5vw,3.75rem)]">
        {title} {accent && <span className="text-grad">{accent}</span>}
      </Heading>
      {body && <p className={`text-lg ${light ? "text-ink-muted" : "text-muted"}`}>{body}</p>}
    </Reveal>
  );
}
