"use client";

import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import { motion } from "framer-motion";
import {
  IconCode,
  IconDevice,
  IconSearch,
  IconMail,
  IconShare,
  IconTerminal,
  IconLayers,
  IconGrid,
  IconArrowRight,
} from "@/components/ui/Icons";

const iconMap = {
  code: IconCode,
  device: IconDevice,
  search: IconSearch,
  mail: IconMail,
  share: IconShare,
  terminal: IconTerminal,
  layers: IconLayers,
  grid: IconGrid,
};

export default function ServicesGrid({ services }) {
  return (
    <section className="border-b border-border bg-bg py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="02 / Services"
            title="Full-stack technical marketing, end to end."
            body="Eight disciplines, one accountable engineering team. Pick one or run them all in parallel."
          />
        </div>

        <StaggerContainer
          as="div"
          className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon] || IconGrid;
            return (
              <motion.div key={service.slug} variants={staggerItem}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col gap-6 bg-bg p-6 transition-colors duration-200 hover:bg-bg-raised"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-fg-dim">{service.number}</span>
                    <Icon className="h-6 w-6 text-accent transition-transform duration-200 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="font-heading text-lg font-medium text-fg group-hover:text-accent">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-fg-dim">{service.shortDescription}</p>
                  </div>
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim group-hover:text-accent">
                    Explore
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
