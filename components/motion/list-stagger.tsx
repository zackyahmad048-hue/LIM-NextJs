'use client'

import { Children } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const MAX_STEP_MS = 40
const DEFAULT_MAX_ITEMS = 8

type ListStaggerProps = {
  children: React.ReactNode
  className?: string
  /** Jumlah item pertama yang dianimasikan; sisanya tampil tanpa animasi. */
  maxItems?: number
  /** Jedah antar item dalam milidetik, dibatasi maksimal 40 ms (§8.2). */
  step?: number
}

// Stagger daftar/kartu untuk mobile: opacity + transform saja, 150-250 ms, maks 8 item (§8.2).
export function ListStagger({ children, className, maxItems = DEFAULT_MAX_ITEMS, step = MAX_STEP_MS }: ListStaggerProps) {
  const reduceMotion = useReducedMotion()
  const items = Children.toArray(children)
  const batas = Math.max(0, Math.min(items.length, Math.floor(maxItems)))
  const jedaDetik = Math.min(Math.max(step, 0), MAX_STEP_MS) / 1000

  return (
    <motion.div
      data-motion
      className={cn(className)}
      initial={reduceMotion ? false : 'hidden'}
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduceMotion ? 0 : jedaDetik } },
      }}
    >
      {items.map((child, index) =>
        index < batas ? (
          <motion.div
            key={index}
            data-motion-item
            variants={{
              hidden: { opacity: 0, y: 8 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0.01 : 0.2 } },
            }}
          >
            {child}
          </motion.div>
        ) : (
          <div key={index}>{child}</div>
        ),
      )}
    </motion.div>
  )
}
