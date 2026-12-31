'use client'

import { Children } from 'react'
import { motion, type Variants } from 'motion/react'
import { MOTION, staggerContainerVariants } from './motion-tokens'

// Satu urutan masuk: delayChildren 300 ms, stagger 100 ms, maksimal 6 item.
// Item masuk dari bawah (enterY) dengan easeOut; token nilai tetap dari MOTION.
const container = staggerContainerVariants()
const enterItemVariants: Variants = {
  hidden: { opacity: 0, y: MOTION.enterY },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION.duration, ease: MOTION.easeOut },
  },
}

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  const items = Children.toArray(children).slice(0, MOTION.maxStaggerItems)
  const sisa = Children.toArray(children).slice(MOTION.maxStaggerItems)

  return (
    <motion.div data-motion variants={container} initial="hidden" animate="show" className={className}>
      {items.map((child, index) => (
        <motion.div key={index} data-motion variants={enterItemVariants}>
          {child}
        </motion.div>
      ))}
      {sisa}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div data-motion variants={enterItemVariants} className={className}>
      {children}
    </motion.div>
  )
}
