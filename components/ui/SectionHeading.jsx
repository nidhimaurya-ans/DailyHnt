import FadeInUp from "@/components/motion/FadeInUp";

/**
 * Standard section header: numbered marker + monospace eyebrow + grotesk headline.
 */
export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className = "",
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <FadeInUp className={`flex max-w-2xl flex-col gap-4 ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-3xl font-medium leading-[1.1] text-fg sm:text-4xl md:text-5xl text-balance">
        {title}
      </h2>
      {body && <p className="text-base leading-relaxed text-fg-dim sm:text-lg">{body}</p>}
    </FadeInUp>
  );
}
