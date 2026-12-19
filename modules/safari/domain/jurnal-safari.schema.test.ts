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
  kendalaCatatan: '-',
  catatanUmum: 'Catatan harian',
}

describe('kirimJurnalSchema (rancangan Owner 17 Des 2026)', () => {
  it('semua kegiatan tidak dilaksanakan lolos tanpa turunan', () => {
    expect(kirimJurnalSchema.safeParse(base).success).toBe(true)
  })

  it('kultum dilaksanakan wajib materi kultum', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, kultumDilaksanakan: true }).success).toBe(false)
    expect(kirimJurnalSchema.safeParse({ ...base, kultumDilaksanakan: true, kultumIsi: 'Isi' }).success).toBe(true)
  })

  it('muasyaroh dilaksanakan wajib ke siapa / anjangsana ke rumah siapa', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, muasyarohDilaksanakan: true }).success).toBe(false)
    expect(
      kirimJurnalSchema.safeParse({ ...base, muasyarohDilaksanakan: true, muasyarohCatatan: 'Rumah Bapak Hendra' }).success,
    ).toBe(true)
  })

  it('mengajar TPQ wajib materi dan jumlah santri', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, mengajarTpqDilaksanakan: true }).success).toBe(false)
    expect(
      kirimJurnalSchema.safeParse({ ...base, mengajarTpqDilaksanakan: true, pelajaranTpq: 'Hafalan juz 30' }).success,
    ).toBe(false)
    expect(
      kirimJurnalSchema.safeParse({
        ...base,
        mengajarTpqDilaksanakan: true,
        pelajaranTpq: 'Hafalan juz 30',
        jumlahSantriTpq: 15,
      }).success,
    ).toBe(true)
  })

  it('kuliah subuh dilaksanakan wajib materi', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, kuliahSubuhDilaksanakan: true }).success).toBe(false)
  })

  it('kendala dan catatan wajib diisi', () => {
    expect(kirimJurnalSchema.safeParse({ ...base, kendalaCatatan: '   ' }).success).toBe(false)
    expect(kirimJurnalSchema.safeParse({ ...base, catatanUmum: '' }).success).toBe(false)
  })

  it('pertanyaan ya/tidak yang belum dijawab ditolak dengan pesan di field itu (D18)', () => {
    const tanpaJawaban: Record<string, unknown> = { ...base }
    delete tanpaJawaban.imamSubuh
    const hasil = kirimJurnalSchema.safeParse(tanpaJawaban)
    expect(hasil.success).toBe(false)
    if (!hasil.success) {
      expect(hasil.error.flatten().fieldErrors.imamSubuh).toContain('Pilih Ya atau Tidak')
    }
  })

  it('semua pertanyaan ya/tidak wajib dijawab, bukan hanya beberapa', () => {
    for (const nama of [
      'kultumDilaksanakan',
      'baktiSosialDilaksanakan',
      'imamIsya',
      'ziarahMakamDilaksanakan',
    ]) {
      const tanpaJawaban: Record<string, unknown> = { ...base }
      delete tanpaJawaban[nama]
      expect(kirimJurnalSchema.safeParse(tanpaJawaban).success, nama).toBe(false)
    }
  })
})
