"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { easeEditorial } from "@/lib/motion";

/** Soft fade on every route change (used by the locale template). */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: easeEditorial }}
    >
      {children}
    </motion.div>
  );
}
