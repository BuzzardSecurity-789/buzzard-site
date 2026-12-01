export default function Eyebrow({ children, light = false, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] ${
        light ? "text-ember" : "text-accent"
      } ${className}`}
    >
      <span className="size-2 rounded-full bg-grad shadow-dot" />
      {children}
    </span>
  );
}
