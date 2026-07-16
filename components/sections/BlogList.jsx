"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

const PAGE_SIZE = 4;

export default function BlogList({ blogs }) {
  const categories = useMemo(() => ["All", ...new Set(blogs.map((b) => b.category))], [blogs]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (activeCategory === "All" ? blogs : blogs.filter((b) => b.category === activeCategory)),
    [blogs, activeCategory]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice(0, page * PAGE_SIZE);

  function handleCategory(category) {
    setActiveCategory(category);
    setPage(1);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Blog categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            onClick={() => handleCategory(category)}
            className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
              activeCategory === category
                ? "border-accent bg-accent text-bg"
                : "border-border-strong text-fg-dim hover:border-accent hover:text-accent"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {visible.map((post) => (
          <motion.div key={post.slug} variants={staggerItem}>
            <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col border border-border">
              <div className={`h-44 bg-gradient-to-br ${post.coverGradient} opacity-80`} aria-hidden="true" />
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

      {page < totalPages && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            className="border border-border-strong px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-fg hover:border-accent hover:text-accent"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
