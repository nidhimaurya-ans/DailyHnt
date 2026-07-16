"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export default function TeamGrid({ team }) {
  return (
    <StaggerContainer className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member) => (
        <motion.div key={member.slug} variants={staggerItem}>
          <Link
            href={`/team/${member.slug}`}
            className="group flex h-full flex-col gap-4 bg-bg p-8 transition-colors hover:bg-bg-raised"
          >
            <div className="flex h-20 w-20 items-center justify-center border border-border-strong font-heading text-2xl text-accent group-hover:border-accent">
              {initials(member.name)}
            </div>
            <div>
              <h3 className="font-heading text-lg font-medium text-fg group-hover:text-accent">{member.name}</h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">{member.role}</p>
            </div>
            <p className="text-sm leading-relaxed text-fg-dim">{member.bio}</p>
          </Link>
        </motion.div>
      ))}
    </StaggerContainer>
  );
}
