import SectionHeading from "@/components/ui/SectionHeading";
import FadeInUp from "@/components/motion/FadeInUp";
import MotionInView from "@/components/motion/MotionInView";
import HoverLift from "@/components/motion/HoverLift";
import Button from "@/components/ui/Button";
import { IconCheck } from "@/components/ui/Icons";

export default function About({ data }) {
  return (
    <section className="border-b border-border bg-bg py-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 sm:px-8 lg:grid-cols-2 lg:px-12">
        <SectionHeading eyebrow={data.eyebrow} title={data.headline} body={data.body} />

        <FadeInUp delay={0.1} className="flex flex-col justify-center gap-6">
          <ul className="flex flex-col gap-4">
            {data.points.map((point, i) => (
              <MotionInView key={point} as="li" delay={i * 0.06} className="flex items-start gap-3 border border-border p-4" distance={14}>
            
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span className="text-sm text-fg-dim sm:text-base">{point}</span>
             
              </MotionInView>
            ))}
          </ul>
          <div>
            <Button href={data.cta.href} variant="outline" prompt={false}>
              {data.cta.label}
            </Button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

