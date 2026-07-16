"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

export default function WhyChooseUs({ data }) {
  return (
    <section className="border-b border-border bg-bg-raised py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <SectionHeading eyebrow={data.eyebrow} title={data.headline} />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {data.reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              variants={staggerItem}
              className="border border-border bg-bg p-8 transition-colors hover:border-accent"
            >
              <span className="font-mono text-xs text-fg-dim">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-heading text-xl font-medium text-fg">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim">{reason.description}</p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
