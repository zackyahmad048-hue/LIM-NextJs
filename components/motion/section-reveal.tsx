'use client'

import { motion, type Variants } from 'motion/react'
import { cn } from '@/lib/utils'
import { MOTION, staggerContainerVariants } from './motion-tokens'

// Sekumpulan blok masuk sekali: tunggu page fade selesai (delayChildren), lalu stagger dari bawah.
// Hero (`load`) dan section bawah layar (`view`) sama-sama menunggu delayChildren token.
// `view` juga menunggu sampai terlihat (whileInView, once).
const containerLoad = staggerContainerVariants(MOTION.delayChildren, MOTION.staggerChildren)
const containerView = staggerContainerVariants()
const enterItemVariants: Variants = {
  hidden: { opacity: 0, y: MOTION.enterY },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION.duration, ease: MOTION.easeOut },
  },
}

type SectionRevealProps = {
  children: React.ReactNode
  className?: string
  /** `load` untuk hero (langsung saat halaman dimuat), `view` untuk section di bawahnya. */
  trigger?: 'load' | 'view'
  'aria-labelledby'?: string
  'aria-label'?: string
}

export function SectionReveal({ children, className, trigger = 'view', ...aria }: SectionRevealProps) {
  const play = trigger === 'load' ? { animate: 'show' as const } : { whileInView: 'show' as const, viewport: { once: true, amount: 0.2 } }

  return (
    <motion.section
      data-motion
      variants={trigger === 'load' ? containerLoad : containerView}
      initial="hidden"
      {...play}
      className={cn(className)}
      {...aria}
    >
      {children}
    </motion.section>
  )
}

export function SectionRevealItem({
  children,
  className,
  as = 'div',
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'li'
}) {
  const Comp = as === 'li' ? motion.li : motion.div
  return (
    <Comp data-motion variants={enterItemVariants} className={className}>
      {children}
    </Comp>
  )
}
