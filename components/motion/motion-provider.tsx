'use client'

import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'

// Semua animasi transform di bawahnya otomatis dimatikan bila pengguna memilih reduced motion
// (opacity tetap berjalan sebagai pengganti — lihat docs/frontend/02.DESIGN_SYSTEM.md §6).
export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    ;(window as Window & { __LIM_HYDRATED__?: boolean }).__LIM_HYDRATED__ = true
  }, [])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
