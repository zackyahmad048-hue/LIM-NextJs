import { describe, it, expect } from 'vitest'
import { createDelegasiDenganAkunSchema, updateDelegasiSchema, UNIT_PONDOK_OPTIONS, KELAS_DELEGASI_OPTIONS, statusDariKelas, labelKategoriDelegasi } from './delegasi-safari.schema'

/** Profil delegasi versi lengkap (semua kolom wajib terisi). */
const profilLengkap = {
  namaLengkap: 'Ahmad Fauzi',
  asalDaerah: 'Sidoarjo',
  jenisPondok: 'INDUK' as const,
  himpunanPelajar: 'Himpunan Pelajar Surabaya',
  kamar: 'A1',
  kelas: "Ma'had Aly Semester IV",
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
  email: 'delegasi@lim.or.id',
  noHp: '08123456789',
  ...profilLengkap,
}

/** Kolom profil wajib + pesan error per field. */
const WAJIB = [
  ['namaLengkap', 'Nama lengkap wajib diisi'],
  ['asalDaerah', 'Asal daerah wajib diisi'],
  ['jenisPondok', 'Jenis pondok wajib diisi'],
  ['kamar', 'Kamar wajib diisi'],
  ['kelas', 'Kelas wajib diisi'],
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
    const parsed = createDelegasiDenganAkunSchema.safeParse(dasar)
    expect(parsed.success).toBe(true)
  })

  it('setiap kolom wajib ditolak per field saat kosong', () => {
    for (const [field, pesan] of WAJIB) {
      const parsed = createDelegasiDenganAkunSchema.safeParse({ ...dasar, [field]: '   ' })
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
      const parsed = createDelegasiDenganAkunSchema.safeParse(tanpa)
      expect(parsed.success, `${field} wajib ada`).toBe(false)
      if (!parsed.success) {
        expect(parsed.error.flatten().fieldErrors[field]?.[0], field).toBeTruthy()
      }
    }
  })

  it('nilai kosong pada select opsional dianggap tidak diisi', () => {
    const parsed = createDelegasiDenganAkunSchema.safeParse({
      ...dasar,
      panitiaSafariDaerahId: '',
      bagian: '',
      unitPondok: '',
    })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
      expect(parsed.data.bagian).toBeUndefined()
      expect(parsed.data.unitPondok).toBeUndefined()
    }
  })

  it('nilai enum tidak valid tetap ditolak', () => {
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'LAIN' }).success).toBe(false)
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, kelas: 'BUKAN' }).success).toBe(false)
  })

  it('id panitia tidak valid ditolak', () => {
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, panitiaSafariDaerahId: 'bukan-cuid' }).success).toBe(false)
  })

  it('titik mukim/dakwah adalah teks profil, bukan FK wajib', () => {
    const parsed = createDelegasiDenganAkunSchema.safeParse({ ...dasar, titikMukim: 'Rumah Pak RT', titikDakwah: 'Masjid Jami' })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.titikMukim).toBe('Rumah Pak RT')
      expect(parsed.data.titikDakwah).toBe('Masjid Jami')
    }
  })
})

describe('normalisasi profil server', () => {
  it('namaLengkap dinormalisasi kapitalisasi awal tiap kata', () => {
    const parsed = createDelegasiDenganAkunSchema.safeParse({ ...dasar, namaLengkap: '  aHMAD   fAUZI ramadhan ' })
    expect(parsed.success).toBe(true)
    if (parsed.success) expect(parsed.data.namaLengkap).toBe('Ahmad Fauzi Ramadhan')
  })

  it('himpunanPelajar dan kamar dinormalisasi UPPERCASE', () => {
    const parsed = createDelegasiDenganAkunSchema.safeParse({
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
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'INDUK', himpunanPelajar: '' }).success).toBe(false)
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'INDUK', himpunanPelajar: 'HPS' }).success).toBe(true)
  })

  it('UNIT wajib unitPondok dari konstanta domain', () => {
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: '', himpunanPelajar: '' }).success).toBe(false)
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: 'PPHMC', himpunanPelajar: '' }).success).toBe(true)
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: 'PP LAIN' }).success).toBe(false)
  })

  it('semua konstanta unit pondok diterima sebagai teks', () => {
    for (const unit of UNIT_PONDOK_OPTIONS) {
      expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: unit, himpunanPelajar: '' }).success).toBe(true)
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
      ...profilLengkap, bagian: '', panitiaSafariDaerahId: '',
    })
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.bagian).toBeUndefined()
      expect(parsed.data.panitiaSafariDaerahId).toBeUndefined()
    }
  })
})

describe('revisi profil: kelas, bagian, kamar, status', () => {
  it('statusDariKelas untuk semua pilihan kelas', () => {
    const harap: Record<string, string> = {
      "Ma'had Aly Semester II": 'NORMAL',
      "Ma'had Aly Semester IV": 'WAJIB',
      "Ma'had Aly Semester VI": 'QODLO',
      'III Aliyah': 'NORMAL',
      'II Aliyah': 'NORMAL',
      'I Aliyah': 'NORMAL',
      'III Tsanawiyah': 'NORMAL',
      'II Tsanawiyah': 'NORMAL',
      'I Tsanawiyah': 'NORMAL',
      Ibtidaiyah: 'NORMAL',
      Lainnya: 'QODLO',
    }
    expect(KELAS_DELEGASI_OPTIONS).toHaveLength(11)
    expect(KELAS_DELEGASI_OPTIONS).toEqual([
      "Ma'had Aly Semester II",
      "Ma'had Aly Semester IV",
      "Ma'had Aly Semester VI",
      'III Aliyah',
      'II Aliyah',
      'I Aliyah',
      'III Tsanawiyah',
      'II Tsanawiyah',
      'I Tsanawiyah',
      'Ibtidaiyah',
      'Lainnya',
    ])
    for (const k of KELAS_DELEGASI_OPTIONS) expect(statusDariKelas(k), k).toBe(harap[k])
    expect(statusDariKelas(null)).toBe('NORMAL')
    expect(statusDariKelas(undefined)).toBe('NORMAL')
  })

  it('kelas di luar daftar 11 pilihan ditolak', () => {
    for (const k of ["Ma'had Aly Semester I", "Ma'had Aly Semester III", "Ma'had Aly Semester V", "Ma'had Aly Semester VII", "Ma'had Aly Semester VIII", 'BUKAN']) {
      expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, kelas: k }).success, k).toBe(false)
      expect(updateDelegasiSchema.safeParse({ ...profilLengkap, kelas: k }).success, k).toBe(false)
    }
    for (const k of KELAS_DELEGASI_OPTIONS) {
      expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, kelas: k }).success, k).toBe(true)
    }
  })

  it('label NORMAL tampil Non-Wajib', () => {
    expect(labelKategoriDelegasi('NORMAL')).toBe('Non-Wajib')
    expect(labelKategoriDelegasi('WAJIB')).toBe('Wajib')
    expect(labelKategoriDelegasi('QODLO')).toBe('Qodlo')
  })

  it('INDUK dan UNIT saling meniadakan', () => {
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'INDUK', unitPondok: 'PPHMC' }).success).toBe(false)
    expect(createDelegasiDenganAkunSchema.safeParse({ ...dasar, jenisPondok: 'UNIT', unitPondok: 'PPHMC', himpunanPelajar: 'HPS' }).success).toBe(false)
  })

  it('Bagian tanpa Kelas ditolak', () => {
    const tanpa: Record<string, unknown> = { ...dasar, bagian: 'Sekretaris' }
    delete tanpa.kelas
    const parsed = createDelegasiDenganAkunSchema.safeParse(tanpa)
    expect(parsed.success).toBe(false)
    if (!parsed.success) expect(parsed.error.flatten().fieldErrors.kelas?.[0]).toContain('Kelas')
  })

  it('Kamar wajib berisi angka', () => {
    const tanpaAngka = createDelegasiDenganAkunSchema.safeParse({ ...dasar, kamar: 'ABC' })
    expect(tanpaAngka.success).toBe(false)
    if (!tanpaAngka.success) expect(tanpaAngka.error.flatten().fieldErrors.kamar?.[0]).toContain('angka')
  })

  it('kelas wajib juga saat ubah', () => {
    const tanpa: Record<string, unknown> = { ...profilLengkap }
    delete tanpa.kelas
    expect(updateDelegasiSchema.safeParse(tanpa).success).toBe(false)
  })
})
