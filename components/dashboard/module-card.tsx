// components/dashboard/module-card.tsx
'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'

interface ModuleCardProps {
  title: string
  description: string
  href: string
  index?: number
}

export function ModuleCard({ title, description, href, index = 0 }: ModuleCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduceMotion
          ? { duration: 0.01 }
          : { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }
      }
      data-slot="card"
    >
      <Link
        href={href}
        className="group block rounded-2xl border border-border bg-card p-5 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-foreground/80">{description}</p>
      </Link>
    </motion.div>
  )
}
