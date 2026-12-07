"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Respects the visitor's prefers-reduced-motion setting for all animations. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
