import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-150 px-6 py-3.5 border";

const variants = {
  primary: "bg-accent text-bg border-accent hover:bg-transparent hover:text-accent",
  secondary: "bg-transparent text-fg border-border-strong hover:border-accent hover:text-accent",
  ghost: "bg-transparent text-fg border-transparent hover:text-accent",
  outline: "bg-transparent text-accent border-accent hover:bg-accent hover:text-bg",
};

/**
 * Terminal-command-styled button. Sharp corners, no shadow, border-based states.
 * Renders as a Next.js Link when `href` is provided, otherwise a <button>.
 */
export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  prompt = true,
  type = "button",
  ...props
}) {
  const classes = `${base} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {prompt && <span aria-hidden="true">$</span>}
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {prompt && <span aria-hidden="true">$</span>}
      {children}
    </button>
  );
}
