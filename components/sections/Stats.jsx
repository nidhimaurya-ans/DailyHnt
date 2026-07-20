import TerminalLabel from "@/components/ui/TerminalLabel";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import FadeInUp from "@/components/motion/FadeInUp";

/**
 * Dashboard-metrics-panel styled stat block with count-up numbers.
 */
export default function Stats({ data }) {
  return (
    <section className="border-b border-border bg-bg-raised py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 text-xl font-bold">
        <FadeInUp>
          <TerminalLabel>{data.label}</TerminalLabel>
        </FadeInUp>

        <div className="mt-8 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
          {data.items.map((item, i) => (
            <FadeInUp
              key={item.label}
              delay={i * 0.08}
              className="flex flex-col gap-2 bg-bg-raised p-6 sm:p-8"
            >
              <AnimatedCounter
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
                className="font-heading text-3xl font-medium text-accent sm:text-4xl"
              />
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-fg-dim">
                {item.label}
              </span>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
