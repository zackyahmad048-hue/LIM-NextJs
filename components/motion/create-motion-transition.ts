// components/motion/create-motion-transition.ts
import { useReducedMotion } from "framer-motion"

export const ease = [0.22, 1, 0.36, 1] as const

export interface MotionTransition {
  duration: number
  ease?: typeof ease
  delay?: number
}

/**
 * Creates a standard motion transition function for dashboard components.
 * Uses the canonical ease curve [0.22, 1, 0.36, 1].
 * Returns reduced duration when motion is disabled.
 */
export function useMotionTransition(): (delay: number) => MotionTransition {
  const reduceMotion = useReducedMotion()
  return (delay: number) =>
    reduceMotion ? { duration: 0.01 } : { duration: 0.45, ease, delay }
}