import Link from "next/link";

const variants = {
  primary: "bg-accent text-ink shadow-btn hover:bg-accent-hover",
  ghost: "border-line-2 bg-panel text-text hover:bg-panel-2",
};

const sizes = {
  md: "h-12 px-5 text-[15px]",
  sm: "h-9 px-4 text-sm",
};

export default function Button({ href, variant = "primary", size = "md", className = "", children, ...props }) {
  const classes = `inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-transparent font-medium transition-[background-color,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`;

  return href ? (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  ) : (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
