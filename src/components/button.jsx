import Link from "next/link";

const variants = {
  primary: "bg-grad text-white shadow-btn hover:-translate-y-0.5 hover:shadow-btn-hover",
  ghost: "border-line-2 bg-white/[0.03] text-text hover:bg-white/[0.08]",
};

export default function Button({ href, variant = "primary", className = "", children, ...props }) {
  const classes = `inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border border-transparent px-6 py-3.5 font-head text-[15px] font-semibold transition duration-200 disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${className}`;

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
