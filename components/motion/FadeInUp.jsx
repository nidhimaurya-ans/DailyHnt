"use client";

import { motion } from "framer-motion";

/**
 * Viewport-triggered fade + slide-up reveal. Fires once, fast/snappy easing
 * to match the brutalist-technical brand feel (no soft bounce).
 */
export default function FadeInUp({
  children,
  delay = 0,
  duration = 0.5,
  y = 24,
  className,
  as: Tag = "div",
  ...props
}) {
  const MotionTag = motion[Tag] || motion.div;
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
