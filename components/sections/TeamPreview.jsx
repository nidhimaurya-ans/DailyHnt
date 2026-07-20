"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import HoverLift from "@/components/motion/HoverLift";
import Image from "next/image";

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export default function TeamPreview({ team }) {
  const preview = team.slice(0, 4);

  return (
    <section className="border-b border-border bg-bg py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow=" Team"
            title="The engineers and strategists behind the work."
          />
          <Button href="/team" variant="secondary" prompt={false} className="shrink-0">
            Meet the full team
          </Button>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {preview.map((member) => (
            <motion.div key={member.slug} variants={staggerItem}>
             


<HoverLift
  as={Link}
  href={`/team/${member.slug}`}
  className="group overflow-hidden border border-border bg-bg transition-all duration-300 hover:border-accent hover:bg-bg-raised"
  whileHoverScale={1.02}
>
  {/* Team Image */}
  <div className="relative aspect-[4/5] overflow-hidden">
    <Image
      src={member.image}
      alt={member.name}
      fill
      className="object-cover transition-transform duration-500 group-hover:scale-110"
    />

    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

    {/* Role Badge */}
    <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white backdrop-blur">
      {member.role}
    </span>
  </div>

  {/* Content */}
  <div className="p-5">
    <h3 className="font-heading text-xl text-fg transition-colors group-hover:text-accent">
      {member.name}
    </h3>

    <p className="mt-2 text-sm leading-relaxed text-fg-dim">
      {member.bio}
    </p>

    <div className="mt-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-accent">
      View Profile →
    </div>
  </div>
</HoverLift>



            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

