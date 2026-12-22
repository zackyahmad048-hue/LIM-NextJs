'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

// Bar aksi bawah form panjang di mobile: satu aksi utama, menempel di atas safe-area (§7.7).
// Tinggi bar dan ruang bawah form disinkronkan lewat --lim-sticky-bar-h agar input
// terakhir tidak tertutup; saat keyboard virtual terbuka, scroll-padding-bottom
// mengikuti visualViewport dan input fokus digulir ke tengah (audit P1 20 baris).
export function StickyActionBar({ children, className }: { children: React.ReactNode; className?: string }) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const form = bar.closest('form')
    if (form) form.dataset.stickyActionForm = 'true'

    const vv = window.visualViewport
    const sync = () => {
      const height = bar.offsetHeight
      if (form) form.style.setProperty('--lim-sticky-bar-h', `${height}px`)
      const keyboard = vv ? Math.max(0, window.innerHeight - vv.height) : 0
      document.documentElement.style.scrollPaddingBottom =
        keyboard > 0 ? `${Math.round(keyboard + height + 16)}px` : ''
    }
    sync()

    const observer = new ResizeObserver(sync)
    observer.observe(bar)
    vv?.addEventListener('resize', sync)
    window.addEventListener('resize', sync)

    const onFocus = (event: FocusEvent) => {
      const target = event.target
      if (!(target instanceof HTMLElement) || !form?.contains(target) || bar.contains(target)) return
      if (!['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return
      window.setTimeout(() => target.scrollIntoView({ block: 'center' }), 50)
    }
    form?.addEventListener('focusin', onFocus)

    return () => {
      observer.disconnect()
      vv?.removeEventListener('resize', sync)
      window.removeEventListener('resize', sync)
      form?.removeEventListener('focusin', onFocus)
      if (form) {
        form.style.removeProperty('--lim-sticky-bar-h')
        delete form.dataset.stickyActionForm
      }
      document.documentElement.style.removeProperty('scroll-padding-bottom')
    }
  }, [])

  return (
    <div
      ref={barRef}
      data-slot="sticky-action-bar"
      className={cn(
        'sticky bottom-0 z-10 mt-6 border-t border-border bg-background pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:static md:mt-4 md:border-0 md:bg-transparent md:p-0',
        className,
      )}
    >
      {children}
    </div>
  )
}
