'use client'

import { AnimatePresence, motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { MOTION } from './motion-tokens'

type SheetTransitionProps = {
  open: boolean
  children: React.ReactNode
  side?: 'bottom' | 'right'
  className?: string
}

// Masuk/keluar bottom sheet & drawer: transform + opacity.
// Enter easeOut (responsif), exit easeIn (cepat keluar) sesuai arahan motion.
// `initial` konstan (tanpa useReducedMotion) agar markup server === klien;
// MotionProvider me-skip offset saat reduce dan mempertahankan fade.
export function SheetTransition({ open, children, side = 'bottom', className }: SheetTransitionProps) {
  const offset = side === 'bottom' ? { y: MOTION.enterY } : { x: MOTION.enterY }

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          data-motion
          className={cn(className)}
          initial={{ opacity: 0, ...offset }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, ...offset, transition: { duration: MOTION.duration, ease: MOTION.easeIn } }}
          transition={{ duration: MOTION.duration, ease: MOTION.easeOut }}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
