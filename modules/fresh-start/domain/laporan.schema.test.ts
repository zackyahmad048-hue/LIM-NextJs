import { describe, expect, it } from 'vitest'
import { LAPORAN_FIELDS, laporanSchemas } from './laporan.schema'

const base = { panitiaSafariDaerahId: 'panitia-1', periode: '1448H' }

describe('laporanSchemas', () => {
  it('memiliki 28 butir yang terbagi 8/6/5/5/4', () => {
    expect([1, 2, 3, 4, 5].map((n) => LAPORAN_FIELDS[n as 1 | 2 | 3 | 4 | 5].length)).toEqual([8, 6, 5, 5, 4])
  })

  it('mengisi default jumlah 0 dan status DRAFT', () => {
    const hasil = laporanSchemas[1].parse(base)
    expect(hasil.jumlahDelegasiWajib).toBe(0)
    expect(hasil.jumlahDelegasiNonWajib).toBe(0)
    expect(hasil.jumlahDelegasiQodlo).toBe(0)
    expect(hasil.status).toBe('DRAFT')
  })

  it('mengubah teks kosong menjadi undefined', () => {
    const hasil = laporanSchemas[1].parse({ ...base, teknisPemberangkatan: '' })
    expect(hasil.teknisPemberangkatan).toBeUndefined()
  })

  it('menolak status DITERIMA/DITOLAK dan panitia kosong', () => {
    expect(laporanSchemas[1].safeParse({ ...base, status: 'DITERIMA' }).success).toBe(false)
    expect(laporanSchemas[5].safeParse({ ...base, panitiaSafariDaerahId: '' }).success).toBe(false)
  })

  it('menerima status DIKIRIM', () => {
    expect(laporanSchemas[2].parse({ ...base, status: 'DIKIRIM' }).status).toBe('DIKIRIM')
  })
})
