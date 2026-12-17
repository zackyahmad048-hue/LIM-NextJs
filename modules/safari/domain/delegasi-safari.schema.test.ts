import { describe, it, expect } from 'vitest'
import { createDelegasiSchema, updateDelegasiSchema, UNIT_PONDOK_OPTIONS } from './delegasi-safari.schema'

const dasar = {
  userId: 'u1',
  namaLengkap: 'Ahmad Fauzi',
  noHp: '08123456789',
}

describe('createDelegasiSchema pilihan kosong', () => {
  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = createDelegasiSchema.safeParse({
      ...dasar,
      panitiaSafariDaerahId: '',
      jenisPondok: '',
      kategoriDelegasi: '',
      unitPondok: '',
    })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
      expect(parsed.data.jenisPondok).toBeUndefined()
      expect(parsed.data.kategoriDelegasi).toBeUndefined()
      expect(parsed.data.unitPondok).toBeUndefined()
    }
  })

  it('nilai enum tidak valid tetap ditolak', () => {
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'LAIN' }).success).toBe(false)
    expect(createDelegasiSchema.safeParse({ ...dasar, kategoriDelegasi: 'BUKAN' }).success).toBe(false)
  })

  it('id panitia tidak valid ditolak', () => {
    expect(createDelegasiSchema.safeParse({ ...dasar, panitiaSafariDaerahId: 'bukan-cuid' }).success).toBe(false)
  })

  it('sertifikasi Al-Quran menerima boolean', () => {
    const parsed = createDelegasiSchema.safeParse({ ...dasar, sertifikasiAlQuran: true })
    expect(parsed.success).toBe(true)
  })

  it('titik mukim/dakwah adalah teks bebas opsional, bukan FK wajib', () => {
    const parsed = createDelegasiSchema.safeParse({ ...dasar, titikMukim: 'Rumah Pak RT', titikDakwah: 'Masjid Jami' })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.titikMukim).toBe('Rumah Pak RT')
      expect(parsed.data.titikDakwah).toBe('Masjid Jami')
    }
    expect(createDelegasiSchema.safeParse({ ...dasar }).success).toBe(true)
  })
})

describe('normalisasi profil server', () => {
  it('namaLengkap dinormalisasi kapitalisasi awal tiap kata', () => {
    const parsed = createDelegasiSchema.safeParse({ ...dasar, namaLengkap: '  aHMAD   fAUZI ramadhan ' })
    expect(parsed.success).toBe(true)
    if (parsed.success) expect(parsed.data.namaLengkap).toBe('Ahmad Fauzi Ramadhan')
  })

  it('himpunanPelajar dan kamar dinormalisasi UPPERCASE', () => {
    const parsed = createDelegasiSchema.safeParse({
      ...dasar, jenisPondok: 'INDUK', himpunanPelajar: 'himpunan pelajar surabaya', kamar: 'a1',
    })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.himpunanPelajar).toBe('HIMPUNAN PELAJAR SURABAYA')
      expect(parsed.data.kamar).toBe('A1')
    }
  })

  it('update juga menormalisasi nama', () => {
    const parsed = updateDelegasiSchema.safeParse({ namaLengkap: 'bUDI santoso' })
    expect(parsed.success).toBe(true)
    if (parsed.success) expect(parsed.data.namaLengkap).toBe('Budi Santoso')
  })
})

describe('wajib bersyarat pondok', () => {
  it('INDUK wajib himpunanPelajar', () => {
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'INDUK' }).success).toBe(false)
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'INDUK', himpunanPelajar: 'HPS' }).success).toBe(true)
  })

  it('UNIT wajib unitPondok dari konstanta domain', () => {
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'UNIT' }).success).toBe(false)
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: 'PPHMC' }).success).toBe(true)
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: 'PP LAIN' }).success).toBe(false)
  })

  it('semua konstanta unit pondok diterima sebagai teks', () => {
    for (const unit of UNIT_PONDOK_OPTIONS) {
      expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: unit }).success).toBe(true)
    }
  })
})

describe('updateDelegasiSchema pilihan kosong', () => {
  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = updateDelegasiSchema.safeParse({ namaLengkap: 'Ahmad', jenisPondok: '', panitiaSafariDaerahId: '' })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.jenisPondok).toBeUndefined()
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
    }
  })

  it('form tanpa perubahan ditolak', () => {
    expect(updateDelegasiSchema.safeParse({ jenisPondok: '', panitiaSafariDaerahId: '' }).success).toBe(false)
  })
})
