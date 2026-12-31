"use client";

import { motion } from "motion/react";
import { MOTION } from "./motion-tokens";

// Blok masuk sekali saat dimuat: opacity 0 → 1, y 24 → 0, 500 ms easeInOut.
// `initial` konstan (server === klien). Reduce: MotionProvider me-skip y, fade tetap.
export function RevealUp({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      data-motion
      className={className}
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION.duration, ease: MOTION.easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}
