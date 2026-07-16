"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: (staggerDelay) => ({
    transition: { staggerChildren: staggerDelay, delayChildren: 0.05 },
  }),
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Wrap a grid/list of children (each should apply `staggerItem` variant)
 * to have them reveal in sequence when scrolled into view.
 */
export default function StaggerContainer({
  children,
  className,
  staggerDelay = 0.08,
  as: Tag = "div",
  ...props
}) {
  const MotionTag = motion[Tag] || motion.div;
  return (
    <MotionTag
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      custom={staggerDelay}
      variants={containerVariants}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
