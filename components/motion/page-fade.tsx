'use client'

import { motion, useReducedMotion } from 'framer-motion'

// Dipakai di app/(public)/template.tsx: konten halaman memudar masuk saat berpindah rute.
// Navbar dan footer ada di layout sehingga tidak ikut berkedip.
export function PageFade({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      data-motion
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={
        reduceMotion
          ? { duration: 0.01 }
          : { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
      }
    >
      {children}
    </motion.div>
  )
}
