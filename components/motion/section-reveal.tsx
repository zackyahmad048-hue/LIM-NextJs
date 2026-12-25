'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { MOTION, enterVariants, staggerContainerVariants } from './motion-tokens'

// Sekumpulan blok masuk sekali: delayChildren 300 ms lalu stagger 100 ms,
// maksimal 6 item (item ke-7+ tampil bersamaan, tanpa jeda tambahan).
// Hero (`load`) langsung masuk tanpa 300 ms tambahan karena transisi rute
// sudah 500 ms; section bawah layar (`view`) menunggu until in view.
const containerLoad = staggerContainerVariants(0, MOTION.staggerChildren)
const containerView = staggerContainerVariants()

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
      initial={false}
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
    <Comp data-motion initial={false} variants={enterVariants} className={className}>
      {children}
    </Comp>
  )
}
