import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const src = readFileSync(path.join(__dirname, 'form-buat-akun.tsx'), 'utf8')

describe('FormBuatAkun (D1 mobile)', () => {
  it('pakai Input/NativeSelect/Button dan atribut mobile yang benar', () => {
    expect(src).toContain("from '@/components/ui/input'")
    expect(src).toContain("from '@/components/forms/native-select'")
    expect(src).toContain('md:grid-cols-2')
    expect(src).toContain('type="email"')
    expect(src).toContain('inputMode="email"')
    expect(src).toContain('autoComplete="name"')
    expect(src).toContain('LEGEND_WAJIB')
  })

  it('tanpa kelas input inline lama', () => {
    expect(src).not.toContain('px-3 py-2')
    expect(src).not.toContain('text-xs')
  })
})
