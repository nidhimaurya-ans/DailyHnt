"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import HoverLift from "@/components/motion/HoverLift";
import { IconStar } from "@/components/ui/Icons";

export default function Testimonials({ testimonials }) {
  return (
    <section className="border-b border-border bg-bg-raised py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow=" Client Word"
          title="Ask the teams who shipped with us."
          align="center"
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t) => (
            <motion.figure key={t.name} variants={staggerItem} className="flex">
              <HoverLift as="figure" className="flex w-full flex-col gap-5 border border-border bg-bg p-6" whileHoverScale={1.01}>
                <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <IconStar
                      key={i}
                      className={`h-4 w-4 ${i < t.rating ? "text-accent-2" : "text-border-strong"}`}
                    />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-fg">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="border-t border-border pt-4 font-mono text-xs uppercase tracking-[0.08em] text-fg-dim">
                  {t.name} — {t.role}, {t.company}
                </figcaption>
              </HoverLift>
            </motion.figure>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

