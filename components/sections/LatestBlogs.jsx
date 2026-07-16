"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

export default function LatestBlogs({ blogs }) {
  const latest = blogs.slice(0, 3);

  return (
    <section className="border-b border-border bg-bg py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="07 / Field Notes" title="Recent writing from the build team." />
          <Button href="/blog" variant="secondary" prompt={false} className="shrink-0">
            Read the blog
          </Button>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <motion.div key={post.slug} variants={staggerItem}>
              <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col border border-border">
                <div className={`h-40 bg-gradient-to-br ${post.coverGradient} opacity-80`} aria-hidden="true" />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <Badge variant="accent">{post.category}</Badge>
                  <h3 className="font-heading text-lg font-medium text-fg group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-fg-dim">{post.excerpt}</p>
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
                    {post.date} · {post.readingTime}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
