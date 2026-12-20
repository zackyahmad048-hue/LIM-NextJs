import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const login = readFileSync(path.join(__dirname, '../login/page.tsx'), 'utf8')
const lupa = readFileSync(path.join(__dirname, '../lupa-password/page.tsx'), 'utf8')
const reset = readFileSync(path.join(__dirname, '../reset-password/reset-form.tsx'), 'utf8')
const ganti = readFileSync(path.join(__dirname, '../dashboard/ganti-sandi/page.tsx'), 'utf8')

describe('Auth D1 mobile', () => {
  it('login/lupa/reset tanpa motion/react dan pakai min-h-dvh', () => {
    for (const src of [login, lupa, reset]) {
      expect(src).not.toContain("from 'motion/react'")
      expect(src).not.toContain('min-h-screen')
      expect(src).toContain('min-h-dvh')
    }
  })

  it('link/aksi sentuh 44px dan teks tidak di bawah text-sm', () => {
    expect(login).toContain('min-h-11')
    expect(login).not.toContain('text-xs')
    expect(lupa).toContain('h-11 w-11')
    expect(lupa).not.toContain('text-xs')
    expect(reset).toContain('h-11 w-11')
    expect(reset).not.toContain('text-xs')
  })

  it('ganti sandi pakai FormField/Input', () => {
    expect(ganti).toContain('FormField')
    expect(ganti).toContain("from '@/components/ui/input'")
    expect(ganti).not.toContain('px-3 py-2')
  })
})
