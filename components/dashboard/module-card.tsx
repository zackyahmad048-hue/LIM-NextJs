'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { MOTION, enterTransition } from '@/components/motion/motion-tokens'

interface ModuleCardProps {
  title: string
  description: string
  href: string
  index?: number
}

export function ModuleCard({ title, description, href, index = 0 }: ModuleCardProps) {
  const delay = Math.min(index, MOTION.maxStaggerItems - 1) * MOTION.staggerChildren

  return (
    <motion.div
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTransition(delay)}
      data-slot="card"
    >
      <Link
        href={href}
        className="group block rounded-2xl border border-border bg-card p-5 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-foreground/80">{description}</p>
      </Link>
    </motion.div>
  )
}
