'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

type SheetTransitionProps = {
  open: boolean
  children: React.ReactNode
  side?: 'bottom' | 'right'
  className?: string
}

// Masuk/keluar bottom sheet & drawer dengan spring ringan; reduced motion = fade singkat (§8.2).
export function SheetTransition({ open, children, side = 'bottom', className }: SheetTransitionProps) {
  const reduceMotion = useReducedMotion()
  const offset = side === 'bottom' ? { y: '100%' } : { x: '100%' }

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          data-motion
          className={cn(className)}
          initial={reduceMotion ? { opacity: 0 } : offset}
          animate={reduceMotion ? { opacity: 1 } : { x: 0, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : offset}
          transition={
            reduceMotion
              ? { duration: 0.01 }
              : { type: 'spring', stiffness: 380, damping: 34, mass: 0.8 }
          }
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
