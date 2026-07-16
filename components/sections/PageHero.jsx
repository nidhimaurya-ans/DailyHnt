import TerminalLabel from "@/components/ui/TerminalLabel";
import FadeInUp from "@/components/motion/FadeInUp";

/**
 * Shared sub-page hero: grid-line background, monospace eyebrow, headline.
 * Used across About, Services, Blog, Team, and Contact index pages.
 */
export default function PageHero({ eyebrow, title, body }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-bg">
      <div className="absolute inset-0 bg-grid bg-grid-fade" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
        <FadeInUp className="flex max-w-2xl flex-col gap-5">
          <TerminalLabel>{eyebrow}</TerminalLabel>
          <h1 className="text-balance font-heading text-4xl font-medium leading-[1.08] text-fg sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {body && <p className="text-base leading-relaxed text-fg-dim sm:text-lg">{body}</p>}
        </FadeInUp>
      </div>
    </section>
  );
}
