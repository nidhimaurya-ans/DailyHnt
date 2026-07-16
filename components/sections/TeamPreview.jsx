"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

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
            eyebrow="04 / Team"
            title="The engineers and strategists behind the work."
          />
          <Button href="/team" variant="secondary" prompt={false} className="shrink-0">
            Meet the full team
          </Button>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {preview.map((member) => (
            <motion.div key={member.slug} variants={staggerItem}>
              <Link href={`/team/${member.slug}`} className="group flex h-full flex-col gap-4 bg-bg p-6 hover:bg-bg-raised">
                <div className="flex h-16 w-16 items-center justify-center border border-border-strong font-heading text-lg text-accent group-hover:border-accent">
                  {initials(member.name)}
                </div>
                <div>
                  <h3 className="font-heading text-base font-medium text-fg group-hover:text-accent">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
                    {member.role}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
