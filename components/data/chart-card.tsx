'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { MOTION, enterTransition } from '@/components/motion/motion-tokens'

interface ChartCardProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  index?: number
}

export function ChartCard({ title, description, children, className, index = 0 }: ChartCardProps) {
  const delay = Math.min(index, MOTION.maxStaggerItems - 1) * MOTION.staggerChildren

  return (
    <motion.div
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTransition(delay)}
      className={cn(
        'rounded-2xl border border-border bg-card p-5 shadow-sm',
        className,
      )}
      data-slot="card"
    >
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="w-full">{children}</div>
    </motion.div>
  )
}
