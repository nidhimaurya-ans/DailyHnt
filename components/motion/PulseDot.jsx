"use client";

import { motion } from "framer-motion";

/**
 * Tiny animated dot for subtle status/ornament.
 */
export default function PulseDot({ className, size = 6, colorClassName = "bg-accent" }) {
  return (
    <motion.span
      className={`${colorClassName}${className ? ` ${className}` : ""}`}
      style={{ width: size, height: size, borderRadius: 999 }}
      aria-hidden="true"
      animate={{
        opacity: [0.55, 1, 0.55],
        scale: [0.9, 1.05, 0.9],
      }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}


