export default function Eyebrow({ children, light = false, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-mono text-sm font-semibold uppercase tracking-[0.12em] sm:text-base ${
        light ? "text-ember" : "text-accent"
      } ${className}`}
    >
      <span className="size-2.5 shrink-0 rounded-full bg-grad shadow-dot" />
      {children}
    </span>
  );
}
