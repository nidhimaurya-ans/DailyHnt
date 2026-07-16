import TerminalLabel from "@/components/ui/TerminalLabel";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/motion/FadeInUp";

export default function ContactCta({ data }) {
  return (
    <section className="relative overflow-hidden bg-bg py-24">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-60" aria-hidden="true" />
      <FadeInUp className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-6 text-center sm:px-8 lg:px-12">
        <TerminalLabel>{data.eyebrow}</TerminalLabel>
        <h2 className="max-w-2xl text-balance font-heading text-3xl font-medium text-fg sm:text-5xl">
          {data.headline}
        </h2>
        <p className="max-w-xl text-sm leading-relaxed text-fg-dim sm:text-base">{data.body}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <Button href={data.primaryCta.href} variant="primary">
            {data.primaryCta.label}
          </Button>
          <Button href={data.secondaryCta.href} variant="secondary" prompt={false}>
            {data.secondaryCta.label}
          </Button>
        </div>
      </FadeInUp>
    </section>
  );
}
