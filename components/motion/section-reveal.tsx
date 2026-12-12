'use client'

import { motion, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

// Setiap section beranda masuk dengan jeda 500 ms setelah terlihat, lalu isinya muncul bergiliran.
// Transform otomatis mati bila pengguna memilih reduced motion (MotionProvider di layout publik).
const SECTION_DELAY = 0.5

const container: Variants = {
  hidden: {},
  show: { transition: { delayChildren: SECTION_DELAY, staggerChildren: 0.12 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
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
  const play = trigger === 'load' ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.2 } }

  return (
    <motion.section data-motion variants={container} initial="hidden" {...play} className={cn(className)} {...aria}>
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
    <Comp data-motion variants={itemVariants} className={className}>
      {children}
    </Comp>
  )
}
