import { describe, it, expect } from 'vitest'
import { kirimJurnalSchema } from './jurnal-safari.schema'

const base = {
  delegasiId: 'd1',
  tanggal: new Date(2026, 1, 20),
  kultumDilaksanakan: false,
  muasyarohDilaksanakan: false,
  imamSubuh: false,
  imamDzuhur: false,
  imamAshar: false,
  imamMaghrib: false,
  imamIsya: false,
  imamTarawihDilaksanakan: false,
  mengajarTpqDilaksanakan: false,
  ngajiKupingDilaksanakan: false,
  kuliahSubuhDilaksanakan: false,
  ziarahMakamDilaksanakan: false,
  baktiSosialDilaksanakan: false,
  adaKendala: false,
}

describe('kirimJurnalSchema kondisional', () => {
  it('semua tidak dilaksanakan lolos tanpa turunan', () => {
    expect(kirimJurnalSchema.safeParse(base).success).toBe(true)
  })

  it('kultum dilaksanakan wajib kultumIsi', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, kultumDilaksanakan: true }).success).toBe(false)
    expect(kirimJurnalSchema.safeParse({ ...base, kultumDilaksanakan: true, kultumIsi: 'Isi' }).success).toBe(true)
  })

  it('adaKendala wajib kendalaCatatan', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, adaKendala: true }).success).toBe(false)
    expect(kirimJurnalSchema.safeParse({ ...base, adaKendala: true, kendalaCatatan: 'Hujan' }).success).toBe(true)
  })

  it('kuliah subuh dilaksanakan wajib kulsubIsi', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, kuliahSubuhDilaksanakan: true }).success).toBe(false)
  })

  it('mengajar TPQ wajib pelajaranTpq', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, mengajarTpqDilaksanakan: true }).success).toBe(false)
    expect(kirimJurnalSchema.safeParse({ ...base, mengajarTpqDilaksanakan: true, pelajaranTpq: 'Hafalan juz 30' }).success).toBe(true)
  })
})
