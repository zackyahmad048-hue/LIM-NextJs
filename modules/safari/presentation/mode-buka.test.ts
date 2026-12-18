import { describe, expect, it } from 'vitest'
import { modeBuka } from './mode-buka'

describe('modeBuka', () => {
  it('hanya ?edit=: form ubah', () => {
    expect(modeBuka({ edit: 'j1' })).toBe('ubah')
  })

  it('hanya ?detail= (laporan) atau ?jurnal= (jurnal): dialog', () => {
    expect(modeBuka({ detail: 'l1' })).toBe('detail')
    expect(modeBuka({ jurnal: 'j1' })).toBe('detail')
  })

  it('?edit= bersama ?detail= atau ?jurnal=: satu keadaan saja, form ubah yang menang', () => {
    expect(modeBuka({ edit: 'j1', detail: 'l1' })).toBe('ubah')
    expect(modeBuka({ edit: 'j1', jurnal: 'j2' })).toBe('ubah')
  })

  it('tanpa keduanya: tidak ada yang dibuka', () => {
    expect(modeBuka({})).toBe('tidak')
  })
})