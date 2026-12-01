import Reveal from "@/components/reveal";
import Eyebrow from "@/components/eyebrow";

export default function SectionHeading({ eyebrow, title, accent, body, center = false, light = false, as: Heading = "h2" }) {
  return (
    <Reveal className={`mb-13 max-w-180 ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <Heading className="mb-4 mt-3.5 text-[clamp(2rem,4.2vw,3.25rem)]">
        {title} {accent && <span className="text-grad">{accent}</span>}
      </Heading>
      {body && <p className={`text-[17px] ${light ? "text-ink-muted" : "text-muted"}`}>{body}</p>}
    </Reveal>
  );
}
