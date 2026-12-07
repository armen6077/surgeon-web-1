"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { easeEditorial } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article";
};

/** Fades content up once when it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: Props) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, ease: easeEditorial, delay }}
    >
      {children}
    </Component>
  );
}
