import { describe, expect, it } from 'vitest'
import { MOTION } from './motion-tokens'

describe('motion-tokens.ts — nilai final keputusan Owner (2026-12-26)', () => {
  it('Mengunci seluruh nilai objek MOTION. Perlu persetujuan Owner untuk mengubah.', () => {
    expect(MOTION).toEqual({
      duration: 0.3,
      ease: 'easeInOut',
      enterY: 24,
      exitY: 12,
      delayChildren: 0.25,
      staggerChildren: 0.08,
      maxStaggerItems: 6,
      interactionDuration: 0.18,
    })
  })
})
