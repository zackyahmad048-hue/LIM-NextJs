'use client'

import { motion, useReducedMotion } from 'framer-motion'

// Dipakai di app/(public)/template.tsx: transisi halaman slide dari kanan + overlay awal.
export function PageFade({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative min-h-full">
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] bg-background"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      )}
      <motion.div
        data-motion
        className="min-h-full"
        initial={reduceMotion ? { opacity: 1 } : { x: 24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
