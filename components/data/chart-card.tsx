'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ChartCardProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  index?: number
}

const ease = [0.22, 1, 0.36, 1] as const

export function ChartCard({ title, description, children, className, index = 0 }: ChartCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduceMotion
          ? { duration: 0.01 }
          : { duration: 0.4, ease, delay: index * 0.06 }
      }
      className={cn(
        'rounded-2xl border border-white/45 bg-card/45 p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.35),0_8px_24px_-16px_oklch(0.147_0.004_49.3/0.2)] backdrop-blur-[12px] dark:border-white/10 dark:bg-card/35',
        className,
      )}
      data-slot="card"
    >
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="w-full">{children}</div>
    </motion.div>
  )
}