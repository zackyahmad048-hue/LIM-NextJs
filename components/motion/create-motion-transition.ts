import type { Transition } from "motion/react";
import { MOTION } from "./motion-tokens";

export type MotionTransition = Transition;

/**
 * Transisi masuk bersama. Reduced motion ditangani MotionProvider: gerak posisi
 * di-skip, fade 500 ms tetap berjalan, jadi tidak ada cabang durasi di sini.
 * Enter memakai easeOut agar responsif; token nilai (durasi) tetap dari MOTION.
 */
export function createMotionTransition(delay = 0): MotionTransition {
  return { duration: MOTION.duration, ease: MOTION.easeOut, delay };
}

/** Hook untuk komponen dashboard yang memakai pola `const t = useMotionTransition()`. */
export function useMotionTransition(): (delay: number) => MotionTransition {
  return createMotionTransition;
}
