export default function Eyebrow({ children, light = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-3 font-mono text-[13px] ${light ? "text-ink-muted" : "text-muted"} ${className}`}>
      <span className="h-0.5 w-6 shrink-0 bg-accent" />
      {children}
    </span>
  );
}
