'use client'

import { motion } from 'motion/react'
import { MOTION } from './motion-tokens'

// Transisi rute: fade opacity murni tanpa translateY agar elemen hero/section
// di dalamnya (SectionReveal/RevealUp/ListStagger) tidak mengalami double-slide 48px.
// `initial` konstan (server === klien); `data-motion` + <noscript> menjaga konten tanpa JS.
// Enter pakai easeOut agar halaman terasa langsung responsif saat masuk.
export function PageFade({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      data-motion
      className="min-h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: MOTION.duration, ease: MOTION.easeOut }}
    >
      {children}
    </motion.div>
  )
}
