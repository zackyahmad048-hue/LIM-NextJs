import type { Transition } from "motion/react";
import { enterTransition } from "./motion-tokens";

export type MotionTransition = Transition;

/**
 * Transisi masuk bersama. Reduced motion ditangani MotionProvider: gerak posisi
 * di-skip, fade 500 ms tetap berjalan, jadi tidak ada cabang durasi di sini.
 */
export function createMotionTransition(delay = 0): MotionTransition {
  return enterTransition(delay);
}

/** Hook untuk komponen dashboard yang memakai pola `const t = useMotionTransition()`. */
export function useMotionTransition(): (delay: number) => MotionTransition {
  return createMotionTransition;
}
