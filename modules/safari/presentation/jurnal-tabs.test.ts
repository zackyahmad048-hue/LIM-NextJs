import { describe, it, expect } from 'vitest'
import { TAB_JURNAL, labelTabJurnal, parseTabJurnal, tabJurnalDefault } from './jurnal-tabs'

describe('TAB_JURNAL', () => {
  it('berisi tiga tab berurutan isi, senarai, roster', () => {
    expect(TAB_JURNAL).toEqual(['isi', 'senarai', 'roster'])
  })
})

describe('tabJurnalDefault', () => {
  it('delegasi beranda di tab Isi', () => {
    expect(tabJurnalDefault(true)).toBe('isi')
  })

  it('pengelola, panitia, dan PW/PC beranda di tab daftar isian', () => {
    expect(tabJurnalDefault(false)).toBe('senarai')
  })
})

describe('parseTabJurnal', () => {
  it('menerima nilai tab yang dikenal', () => {
    expect(parseTabJurnal('roster', false)).toBe('roster')
    expect(parseTabJurnal('isi', false)).toBe('isi')
    expect(parseTabJurnal('senarai', true)).toBe('senarai')
  })

  it('tanpa nilai jatuh ke tab bawaan per peran', () => {
    expect(parseTabJurnal(undefined, true)).toBe('isi')
    expect(parseTabJurnal(undefined, false)).toBe('senarai')
  })

  it('nilai tak dikenal diabaikan, bukan melempar', () => {
    expect(parseTabJurnal('tab-hantu', false)).toBe('senarai')
    expect(parseTabJurnal('', true)).toBe('isi')
    expect(parseTabJurnal(['isi', 'roster'], false)).toBe('senarai')
    expect(parseTabJurnal(123, false)).toBe('senarai')
  })

  it('paksa menang atas ?tab= (dipakai saat ?edit= atau ?jurnal= dibuka)', () => {
    expect(parseTabJurnal('roster', false, 'isi')).toBe('isi')
    expect(parseTabJurnal(undefined, true, 'isi')).toBe('isi')
  })
})

describe('labelTabJurnal', () => {
  it('label tetap untuk tab Isi dan Roster', () => {
    expect(labelTabJurnal('isi', false)).toBe('Isi')
    expect(labelTabJurnal('isi', true)).toBe('Isi')
    expect(labelTabJurnal('roster', false)).toBe('Roster')
  })

  it('delegasi tidak dijanjikan "semua": tab senarai menjadi Riwayat saya', () => {
    expect(labelTabJurnal('senarai', true)).toBe('Riwayat saya')
    expect(labelTabJurnal('senarai', false)).toBe('Semua jurnal')
  })
})
