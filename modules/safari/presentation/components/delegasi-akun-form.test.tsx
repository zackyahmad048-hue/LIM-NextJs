import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const src = readFileSync(path.join(__dirname, 'delegasi-akun-form.tsx'), 'utf8')

describe('DelegasiAkunForm (D1 mobile)', () => {
  it('pakai pola form bersama dan kontrol 44px/atribut benar', () => {
    expect(src).toContain('StickyActionBar')
    expect(src).toContain('LEGEND_WAJIB')
    expect(src).toContain('type="email"')
    expect(src).toContain('inputMode="email"')
    expect(src).toContain('type="tel"')
    expect(src).toContain('inputMode="tel"')
    expect(src).toContain('autoComplete="tel"')
    expect(src).toContain('md:grid-cols-2')
    expect(src).toContain('FormSection')
  })

  it('tidak pakai input inline px-3 py-2', () => {
    expect(src).not.toContain('px-3 py-2')
    expect(src).not.toContain("text-xs")
  })
})
