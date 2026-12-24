import type { Transition } from "motion/react";
import { enterTransition } from "./motion-tokens";

export type MotionTransition = Transition;

/** Transisi masuk bersama (220 ms); reduced motion ditangani MotionProvider. */
export function createMotionTransition(delay = 0): MotionTransition {
  return enterTransition(delay);
}

/** Hook untuk komponen dashboard yang memakai pola `const t = useMotionTransition()`. */
export function useMotionTransition(): (delay: number) => MotionTransition {
  return createMotionTransition;
}
