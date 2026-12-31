'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Pembungkus tabel/grafik yang bisa digulir horizontal.
 * Menampilkan bayangan tepi kanan + petunjuk "Geser ke samping" di mobile
 * saat masih ada konten tersembunyi; keduanya hilang saat sudah mentok kanan.
 * Tanpa animasi berat; hormati prefers-reduced-motion.
 */
export function ScrollHint({
  children,
  className,
  scrollClassName,
}: {
  children: React.ReactNode
  className?: string
  /** Kelas untuk elemen scroll (mis. border/rounded). */
  scrollClassName?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [canScrollRight, setCanScrollRight] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => {
      // Toleransi 4px agar "mentok" tidak gagal karena subpiksel.
      setCanScrollRight(el.scrollWidth - el.scrollLeft - el.clientWidth > 4)
    }
    check()
    el.addEventListener('scroll', check, { passive: true })
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null
    ro?.observe(el)
    window.addEventListener('resize', check)
    return () => {
      el.removeEventListener('scroll', check)
      ro?.disconnect()
      window.removeEventListener('resize', check)
    }
  }, [])

  return (
    <div className={cn('relative', className)}>
      <div className="relative">
        <div ref={ref} data-slot="scroll-hint-viewport" className={cn('overflow-x-auto', scrollClassName)}>
          {children}
        </div>
        <div
          aria-hidden="true"
          data-slot="scroll-hint-shadow"
          data-visible={canScrollRight ? 'true' : 'false'}
          className={cn(
            'pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent transition-opacity duration-200',
            'motion-reduce:transition-none',
            canScrollRight ? 'opacity-100' : 'opacity-0',
          )}
        />
      </div>
      <p
        aria-hidden="true"
        data-slot="scroll-hint-label"
        data-visible={canScrollRight ? 'true' : 'false'}
        className={cn(
          'mt-2 text-sm text-muted-foreground md:hidden',
          canScrollRight ? 'block' : 'hidden',
        )}
      >
        Geser ke samping →
      </p>
    </div>
  )
}
