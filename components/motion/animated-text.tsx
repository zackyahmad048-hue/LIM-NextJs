"use client";

import { useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";

type AnimatedTextProps = {
  text: string;
  className?: string;
  animateBy?: "words" | "letters" | "block";
  direction?: "top" | "bottom";
  delay?: number;
  stepDuration?: number;
  threshold?: number;
  rootMargin?: string;
  onAnimationComplete?: () => void;
};

export function AnimatedText({
  text,
  className,
  animateBy = "block",
  direction = "bottom",
  delay = 500,
  stepDuration = 0.6,
  threshold = 0.1,
  rootMargin = "0px",
  onAnimationComplete,
}: AnimatedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  const segments = useMemo(() => {
    if (animateBy === "block") return null;
    if (animateBy === "letters") return text.split("");
    return text.split(" ");
  }, [text, animateBy]);

  const yFrom = direction === "top" ? -12 : 12;

  if (animateBy === "block") {
    return (
      <motion.span
        ref={ref}
        className={className}
        aria-label={text}
        initial={{ opacity: 0, y: yFrom }}
        animate={isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{
          duration: stepDuration,
          delay: delay / 1000,
          ease: [0.16, 1, 0.3, 1],
        }}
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
          initial={{ opacity: 0, y: yFrom }}
          animate={isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{
            duration: stepDuration,
            delay: (delay / 1000) * i,
            ease: [0.16, 1, 0.3, 1],
          }}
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
