'use client'

import { motion } from 'motion/react'
import { MOTION } from './motion-tokens'

// Tanda verifikasi muncul lewat fade dua langkah: jawaban atas aksi pengguna.
export function VerifiedMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-8 text-success" fill="none" role="img" aria-label="Terverifikasi">
      <motion.path
        data-motion
        d="M 2 12 a 10 10 0 1 1 20 0 a 10 10 0 1 1 -20 0"
        stroke="currentColor"
        strokeWidth="1.75"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: MOTION.duration, ease: MOTION.easeOut }}
      />
      <motion.path
        data-motion
        d="M7.5 12.5l3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: MOTION.duration, ease: MOTION.easeOut, delay: MOTION.staggerChildren }}
      />
    </svg>
  )
}
