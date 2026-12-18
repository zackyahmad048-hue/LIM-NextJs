import { describe, expect, it } from 'vitest'
import { formatNilai, formatNilaiJurnal } from './format-nilai'
import type { JurnalFieldDef } from '@/modules/safari/domain/jurnal-safari.fields'

const CEKLIS: JurnalFieldDef = { name: 'kultumDilaksanakan', label: 'Kultum dilaksanakan', type: 'checkbox' }
const ANGKA_FIELD: JurnalFieldDef = { name: 'jumlahSantriTpq', label: 'Jumlah santri', type: 'number' }

describe('formatNilai', () => {
  it('boolean jadi Ya/Tidak', () => {
    expect(formatNilai(true)).toBe('Ya')
    expect(formatNilai(false)).toBe('Tidak')
  })

  it('angka memakai pemisah ribuan id-ID', () => {
    expect(formatNilai(12345)).toBe('12.345')
    expect(formatNilai(0)).toBe('0')
    expect(formatNilai(1234.5)).toBe('1.234,5')
  })

  it('tanggal jadi id-ID', () => {
    expect(formatNilai(new Date('2026-02-20T03:10:00.000Z'))).toContain('2026')
  })

  it('array jadi daftar dan objek jadi kunci: nilai', () => {
    expect(formatNilai(['a', 'b'])).toBe('a, b')
    expect(formatNilai({ kultumIsi: 'Tiga menit' })).toBe('kultumIsi: Tiga menit')
  })

  it('yang kosong (null, undefined, string kosong, array/objek kosong, angka tak terhingga) jadi tanda hubung', () => {
    for (const kosong of [null, undefined, '', [], {}, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(formatNilai(kosong)).toBe('—')
    }
  })

  it('teks biasa tetap teks', () => {
    expect(formatNilai('Nasi kotak')).toBe('Nasi kotak')
  })
})

describe('formatNilaiJurnal', () => {
  it('checkbox dibaca dari tipe field: null/undefined tetap Tidak', () => {
    expect(formatNilaiJurnal({ kultumDilaksanakan: true }, CEKLIS)).toBe('Ya')
    expect(formatNilaiJurnal({ kultumDilaksanakan: false }, CEKLIS)).toBe('Tidak')
    expect(formatNilaiJurnal({}, CEKLIS)).toBe('Tidak')
    expect(formatNilaiJurnal({ kultumDilaksanakan: null }, CEKLIS)).toBe('Tidak')
  })

  it('field selain checkbox mengikuti nilainya', () => {
    expect(formatNilaiJurnal({ jumlahSantriTpq: 20 }, ANGKA_FIELD)).toBe('20')
    expect(formatNilaiJurnal({ jumlahSantriTpq: null }, ANGKA_FIELD)).toBe('—')
  })
})