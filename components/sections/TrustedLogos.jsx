import MarqueeRow from "@/components/ui/MarqueeRow";

export default function TrustedLogos({ data }) {
  return (
    <section className="border-b border-border bg-bg py-12 bg-gray-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <p className="text-center font-mono  font-bold text-xl uppercase tracking-[0.2em] text-fg-dim">
          {data.label}
        </p>
      </div>
      <div className="mt-8">
        <MarqueeRow items={data.logos} />
      </div>
    </section>
  );
}
