"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { MOTION } from "./motion-tokens";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

// Blok di bawah layar masuk sekali saat terlihat: opacity 0 → 1, y 24 → 0.
// `initial` konstan agar markup server === klien. Reduce: MotionProvider me-skip y,
// fade tetap berjalan. `data-motion` + <noscript> menjaga konten tanpa JavaScript.
export function Reveal({
  children,
  className,
  delay = 0,
  y = MOTION.enterY,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      data-motion
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: MOTION.duration, ease: MOTION.easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}
