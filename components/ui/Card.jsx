/**
 * Sharp-edged bordered card, hover border-glow via box-shadow (no blur/shadow-default).
 * Kept as a plain server component; motion wrapping is done by callers when needed.
 */
export default function Card({ children, className = "", as: Tag = "div", hoverGlow = true }) {
  return (
    <Tag
      className={`group relative border border-border bg-bg-raised p-6 transition-[border-color,box-shadow] duration-200 ${
        hoverGlow ? "hover:border-accent hover:shadow-[0_0_0_1px_var(--color-accent)]" : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
