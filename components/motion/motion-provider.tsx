'use client'

import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'

// Semua animasi transform di bawahnya otomatis dimatikan bila pengguna memilih reduced motion
// (opacity tetap berjalan sebagai pengganti — lihat docs/frontend/02.DESIGN_SYSTEM.md §6).
export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const html = document.documentElement
    html.removeAttribute('data-motion-pending')
    ;(window as Window & { __LIM_HYDRATED__?: boolean }).__LIM_HYDRATED__ = true

    try {
      if (window.sessionStorage.getItem('lim-entrance-selesai')) {
        html.setAttribute('data-entrance-done', '')
      } else {
        window.sessionStorage.setItem('lim-entrance-selesai', '1')
      }
    } catch {
      // storage ditolak: entrance tetap berjalan normal.
    }

    // Pengaman kedua bila Motion macet setelah hydrate: tampilkan konten di
    // viewport yang masih tersembunyi setelah 2,5 dtk (audit P1 154 baris).
    const timer = window.setTimeout(() => {
      const vh = window.innerHeight
      for (const el of document.querySelectorAll<HTMLElement>('[data-motion], [style*="opacity"]')) {
        const r = el.getBoundingClientRect()
        if (r.top >= vh || r.bottom <= 0 || r.height <= 0) continue
        if (parseFloat(getComputedStyle(el).opacity) < 0.05) {
          el.style.opacity = '1'
          el.style.transform = 'none'
        }
      }
    }, 2500)
    return () => window.clearTimeout(timer)
  }, [])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
