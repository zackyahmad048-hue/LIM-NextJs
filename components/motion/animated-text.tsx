"use client";

import { useMemo, useRef } from "react";
import { motion, useInView } from "motion/react";
import { MOTION } from "./motion-tokens";

type AnimatedTextProps = {
  text: string;
  className?: string;
  animateBy?: "words" | "letters" | "block";
  direction?: "top" | "bottom";
  delay?: number;
  stepDuration?: number;
  threshold?: number;
  onAnimationComplete?: () => void;
};

// Blok teks masuk sekali saat terlihat: opacity 0 → 1, y 24 → 0, 500 ms easeInOut.
// `initial` konstan agar markupserver === klien. Reduce: MotionProvider me-skip y,
// fade tetap; marquee tidak dipakai di sini.
export function AnimatedText({
  text,
  className,
  animateBy = "block",
  direction = "bottom",
  delay = 0,
  stepDuration = MOTION.duration,
  threshold = 0.1,
  onAnimationComplete,
}: AnimatedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  const segments = useMemo(() => {
    if (animateBy === "block") return null;
    if (animateBy === "letters") return text.split("");
    return text.split(" ");
  }, [text, animateBy]);

  const yFrom = direction === "top" ? -MOTION.enterY : MOTION.enterY;
  const transition = { duration: stepDuration, ease: MOTION.easeOut, delay };

  if (animateBy === "block") {
    return (
      <motion.span
        ref={ref}
        data-motion
        className={className}
        aria-label={text}
        initial={{ opacity: 0, y: yFrom }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={transition}
        onAnimationComplete={onAnimationComplete}
        style={{ display: "inline-block" }}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <span ref={ref} className={className} aria-label={text}>
      {segments!.map((seg, i) => (
        <motion.span
          key={i}
          data-motion
          initial={{ opacity: 0, y: yFrom }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ ...transition, delay: delay + Math.min(i, MOTION.maxStaggerItems - 1) * MOTION.staggerChildren }}
          onAnimationComplete={i === segments!.length - 1 ? onAnimationComplete : undefined}
          style={{ display: "inline-block", whiteSpace: animateBy === "words" ? "pre" : "normal" }}
        >
          {seg}
          {animateBy === "words" && i < segments!.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
