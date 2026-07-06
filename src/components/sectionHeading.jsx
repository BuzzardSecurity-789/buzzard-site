import Reveal from "@/components/reveal";

export default function SectionHeading({ eyebrow, title, align = "left" }) {
  const isCenter = align === "center";

  return (
    <Reveal variant="rise" className={isCenter ? "text-center" : "text-left"}>
      {eyebrow && (
        <span
          className={`mb-4 flex items-center gap-2 text-sm font-medium tracking-[0.2em] text-accent uppercase ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-6 bg-accent-deep" />
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-2xl text-4xl leading-tight text-text md:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}
