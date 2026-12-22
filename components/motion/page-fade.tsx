'use client'

import { motion } from 'motion/react'
import { MOTION } from './motion-tokens'

// Transisi rute: konten memudar + naik 500 ms, tanpa overlay dan tanpa delay tambahan.
// `initial` konstan (server === klien); reduce ditangani MotionProvider yang me-skip y
// dan mempertahankan fade. `data-motion` + <noscript> menjaga konten terlihat tanpa JS.
export function PageFade({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      data-motion
      className="min-h-full"
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION.duration, ease: MOTION.ease }}
    >
      {children}
    </motion.div>
  )
}
