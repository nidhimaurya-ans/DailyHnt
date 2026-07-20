"use client";

import { motion } from "framer-motion";

/**
 * Generic in-view motion wrapper.
 * - Small, snappy easing to match the site's brand.
 * - Fires once by default.
 */
export default function MotionInView({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  duration = 0.55,
  distance = 18,
  scaleFrom = 1,
  scaleTo = 1,
  opacityFrom = 0,
  opacityTo = 1,
  once = true,
  margin = "-80px",
  ease = [0.16, 1, 0.3, 1],
  ...props
}) {
  const MotionTag = motion[Tag] || motion.div;

  return (
    <MotionTag
      initial={{ opacity: opacityFrom, y: distance, scale: scaleFrom }}
      whileInView={{ opacity: opacityTo, y: 0, scale: scaleTo }}
      viewport={{ once: !!once, margin }}
      transition={{ duration, delay, ease }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

