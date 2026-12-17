import { describe, it, expect } from 'vitest'
import { createDelegasiSchema, updateDelegasiSchema, UNIT_PONDOK_OPTIONS } from './delegasi-safari.schema'

/** Profil delegasi versi lengkap (semua kolom wajib terisi). */
const profilLengkap = {
  namaLengkap: 'Ahmad Fauzi',
  asalDaerah: 'Sidoarjo',
  jenisPondok: 'INDUK' as const,
  himpunanPelajar: 'Himpunan Pelajar Surabaya',
  kamar: 'A1',
  titikMukim: 'Rumah Pak RT',
  titikDakwah: 'Masjid Jami',
  dusun: 'Dusun 1',
  rtRw: 'RT 02 / RW 05',
  desaKelurahan: 'Sukasari',
  kecamatan: 'Sukasari',
  kabupatenKota: 'Kota Bandung',
  namaMediator: 'Bapak Hendra',
}

const dasar = {
  userId: 'u1',
  noHp: '08123456789',
  ...profilLengkap,
}

/** Kolom profil wajib + pesan error per field. */
const WAJIB = [
  ['namaLengkap', 'Nama lengkap wajib diisi'],
  ['asalDaerah', 'Asal daerah wajib diisi'],
  ['jenisPondok', 'Jenis pondok wajib diisi'],
  ['kamar', 'Kamar wajib diisi'],
  ['titikMukim', 'Titik mukim wajib diisi'],
  ['titikDakwah', 'Titik dakwah wajib diisi'],
  ['dusun', 'Dusun wajib diisi'],
  ['rtRw', 'RT/RW wajib diisi'],
  ['desaKelurahan', 'Desa/kelurahan wajib diisi'],
  ['kecamatan', 'Kecamatan wajib diisi'],
  ['kabupatenKota', 'Kabupaten/kota wajib diisi'],
  ['namaMediator', 'Nama mediator wajib diisi'],
] as const

describe('createDelegasiSchema profil wajib', () => {
  it('profil lengkap diterima', () => {
    const parsed = createDelegasiSchema.safeParse(dasar)
    expect(parsed.success).toBe(true)
  })

  it('setiap kolom wajib ditolak per field saat kosong', () => {
    for (const [field, pesan] of WAJIB) {
      const parsed = createDelegasiSchema.safeParse({ ...dasar, [field]: '   ' })
      expect(parsed.success, `${field} harus ditolak`).toBe(false)
      if (!parsed.success) {
        expect(parsed.error.flatten().fieldErrors[field]?.[0], field).toBe(pesan)
      }
    }
  })

  it('setiap kolom wajib ditolak per field saat tidak dikirim', () => {
    for (const [field] of WAJIB) {
      const tanpa = { ...dasar } as Record<string, unknown>
      delete tanpa[field]
      const parsed = createDelegasiSchema.safeParse(tanpa)
      expect(parsed.success, `${field} wajib ada`).toBe(false)
      if (!parsed.success) {
        expect(parsed.error.flatten().fieldErrors[field]?.[0], field).toBeTruthy()
      }
    }
  })

  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = createDelegasiSchema.safeParse({
      ...dasar,
      panitiaSafariDaerahId: '',
      kategoriDelegasi: '',
      unitPondok: '',
      asalPondok: '',
    })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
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

  it('titik mukim/dakwah adalah teks profil, bukan FK wajib', () => {
    const parsed = createDelegasiSchema.safeParse({ ...dasar, titikMukim: 'Rumah Pak RT', titikDakwah: 'Masjid Jami' })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.titikMukim).toBe('Rumah Pak RT')
      expect(parsed.data.titikDakwah).toBe('Masjid Jami')
    }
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
    const parsed = updateDelegasiSchema.safeParse({ ...profilLengkap, namaLengkap: 'bUDI santoso' })
    expect(parsed.success).toBe(true)
    if (parsed.success) expect(parsed.data.namaLengkap).toBe('Budi Santoso')
  })
})

describe('wajib bersyarat pondok', () => {
  it('INDUK wajib himpunanPelajar', () => {
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'INDUK', himpunanPelajar: '' }).success).toBe(false)
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'INDUK', himpunanPelajar: 'HPS' }).success).toBe(true)
  })

  it('UNIT wajib unitPondok dari konstanta domain', () => {
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: '' }).success).toBe(false)
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: 'PPHMC' }).success).toBe(true)
    expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: 'PP LAIN' }).success).toBe(false)
  })

  it('semua konstanta unit pondok diterima sebagai teks', () => {
    for (const unit of UNIT_PONDOK_OPTIONS) {
      expect(createDelegasiSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: unit }).success).toBe(true)
    }
  })

  it('kondisi sama berlaku saat update', () => {
    expect(updateDelegasiSchema.safeParse({ ...profilLengkap, jenisPondok: 'INDUK', himpunanPelajar: '' }).success).toBe(false)
    expect(updateDelegasiSchema.safeParse({ ...profilLengkap, jenisPondok: 'UNIT', unitPondok: '' }).success).toBe(false)
  })
})

describe('updateDelegasiSchema profil wajib', () => {
  it('profil lengkap diterima', () => {
    const parsed = updateDelegasiSchema.safeParse(profilLengkap)
    expect(parsed.success).toBe(true)
  })

  it('setiap kolom wajib ditolak per field saat kosong', () => {
    for (const [field, pesan] of WAJIB) {
      const parsed = updateDelegasiSchema.safeParse({ ...profilLengkap, [field]: '  ' })
      expect(parsed.success, `${field} harus ditolak`).toBe(false)
      if (!parsed.success) {
        expect(parsed.error.flatten().fieldErrors[field]?.[0], field).toBe(pesan)
      }
    }
  })

  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = updateDelegasiSchema.safeParse({
      ...profilLengkap, kategoriDelegasi: '', panitiaSafariDaerahId: '',
    })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.kategoriDelegasi).toBeUndefined()
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
    }
  })
})
