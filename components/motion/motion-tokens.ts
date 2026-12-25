// NILAI FINAL KEPUTUSAN OWNER (2026-12-26). Jangan ubah tanpa persetujuan eksplisit Owner.
// Sumber tunggal nilai Motion untuk publik dan dashboard (Fase 3, UI-MOTION-FIX-PROMPT.md).
// Hanya transform dan opacity. Under reduce, MotionConfig me-skip gerak posisi/scale dan
// mempertahankan fade 500 ms + stagger — jadi tidak ada cabang useReducedMotion di sini.

import type { Variants } from 'motion/react'

export const MOTION = {
  duration: 0.3,
  ease: 'easeInOut' as const,
  enterY: 24,
  exitY: 12,
  delayChildren: 0.25,
  staggerChildren: 0.08,
  maxStaggerItems: 6,
  interactionDuration: 0.18,
} as const

export const enterVariants: Variants = {
  hidden: { opacity: 0, y: MOTION.enterY },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION.duration, ease: MOTION.ease },
  },
}

export function staggerContainerVariants(
  delayChildren: number = MOTION.delayChildren,
  staggerChildren: number = MOTION.staggerChildren,
): Variants {
  return {
    hidden: {},
    show: { transition: { delayChildren, staggerChildren } },
  }
}

// Transisi masuk untuk blok/kartu. Tanpa cabang useReducedMotion: MotionProvider
// me-skip y/scale saat reduce, sedangkan fade 500 ms tetap berjalan.
export function enterTransition(delay = 0) {
  return { duration: MOTION.duration, ease: MOTION.ease, delay }
}
