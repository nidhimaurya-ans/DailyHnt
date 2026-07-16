"use client";

import { motion } from "framer-motion";

/**
 * Line-by-line reveal for headline text. Splits on the provided lines array
 * and animates each with a clip-path wipe for a technical, precise feel.
 */
export default function RevealText({ lines = [], className, lineClassName, delay = 0 }) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`block ${lineClassName || ""}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
