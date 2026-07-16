export default function Badge({ children, className = "", variant = "default" }) {
  const variants = {
    default: "border-border-strong text-fg-dim",
    accent: "border-accent text-accent",
    amber: "border-accent-2 text-accent-2",
  };

  return (
    <span
      className={`inline-flex items-center border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
