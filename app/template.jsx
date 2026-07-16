"use client";

import { motion } from "framer-motion";

/**
 * Next.js template.jsx re-mounts on every navigation, giving each route
 * a fresh enter animation without needing AnimatePresence for exits.
 */
export default function Template({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
