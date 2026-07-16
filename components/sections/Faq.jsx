import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import FadeInUp from "@/components/motion/FadeInUp";

export default function Faq({ faqs, eyebrow = "06 / FAQ", title = "Questions worth answering up front." }) {
  return (
    <section id="faq" className="border-b border-border bg-bg py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <FadeInUp delay={0.1}>
            <Accordion items={faqs} />
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
