import { z } from 'zod'

// ============================================
// TITIK MUKIM DTO
// ============================================
export const titikMukimDtoSchema = z.object({
  id: z.string(),
  nama: z.string(),
  alamat: z.string(),
  provinsi: z.string(),
  kabupaten: z.string(),
  kecamatan: z.string(),
  desa: z.string(),
  dusun: z.string().nullable(),
  picNama: z.string().nullable(),
  picNoHp: z.string().nullable(),
  kapasitas: z.number().int(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})
export type TitikMukimDto = z.infer<typeof titikMukimDtoSchema>

export function toTitikMukimDto(t: {
  id: string
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  desa: string
  dusun: string | null
  picNama: string | null
  picNoHp: string | null
  kapasitas: number
  createdAt: Date
  updatedAt: Date
}): TitikMukimDto {
  return {
    id: t.id,
    nama: t.nama,
    alamat: t.alamat,
    provinsi: t.provinsi,
    kabupaten: t.kabupaten,
    kecamatan: t.kecamatan,
    desa: t.desa,
    dusun: t.dusun,
    picNama: t.picNama,
    picNoHp: t.picNoHp,
    kapasitas: t.kapasitas,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }
}

// ============================================
// TITIK DAKWAH DTO
// ============================================
export const titikDakwahDtoSchema = z.object({
  id: z.string(),
  nama: z.string(),
  alamat: z.string(),
  provinsi: z.string(),
  kabupaten: z.string(),
  kecamatan: z.string(),
  desa: z.string(),
  dusun: z.string().nullable(),
  tipeDakwah: z.enum(['MASJID', 'MUSHOLA', 'LANGGAR', 'LAINNYA']),
  picNama: z.string().nullable(),
  picNoHp: z.string().nullable(),
  titikMukimId: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})
export type TitikDakwahDto = z.infer<typeof titikDakwahDtoSchema>

export function toTitikDakwahDto(t: {
  id: string
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  desa: string
  dusun: string | null
  tipeDakwah: 'MASJID' | 'MUSHOLA' | 'LANGGAR' | 'LAINNYA'
  picNama: string | null
  picNoHp: string | null
  titikMukimId: string | null
  createdAt: Date
  updatedAt: Date
}): TitikDakwahDto {
  return {
    id: t.id,
    nama: t.nama,
    alamat: t.alamat,
    provinsi: t.provinsi,
    kabupaten: t.kabupaten,
    kecamatan: t.kecamatan,
    desa: t.desa,
    dusun: t.dusun,
    tipeDakwah: t.tipeDakwah,
    picNama: t.picNama,
    picNoHp: t.picNoHp,
    titikMukimId: t.titikMukimId,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }
}

// ============================================
// DELEGASI DTO
// ============================================
export const delegasiDtoSchema = z.object({
  id: z.string(),
  titikMukimId: z.string(),
  titikDakwahId: z.string(),
  userId: z.string(),
  namaLengkap: z.string(),
  noHp: z.string(),
  asalPondok: z.string().nullable(),
  status: z.enum(['AKTIF', 'GUGUR', 'SELESAI', 'IZIN']),
  alasanGugur: z.string().nullable(),
  kategoriDelegasi: z.enum(['WAJIB', 'NORMAL', 'QODLO']),
  sertifikasiAlQuran: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})
export type DelegasiDto = z.infer<typeof delegasiDtoSchema>

export function toDelegasiDto(d: {
  id: string
  titikMukimId: string
  titikDakwahId: string
  userId: string
  namaLengkap: string
  noHp: string
  asalPondok: string | null
  status: 'AKTIF' | 'GUGUR' | 'SELESAI' | 'IZIN'
  alasanGugur: string | null
  kategoriDelegasi: 'WAJIB' | 'NORMAL' | 'QODLO'
  sertifikasiAlQuran: boolean
  createdAt: Date
  updatedAt: Date
}): DelegasiDto {
  return {
    id: d.id,
    titikMukimId: d.titikMukimId,
    titikDakwahId: d.titikDakwahId,
    userId: d.userId,
    namaLengkap: d.namaLengkap,
    noHp: d.noHp,
    asalPondok: d.asalPondok,
    status: d.status,
    alasanGugur: d.alasanGugur,
    kategoriDelegasi: d.kategoriDelegasi,
    sertifikasiAlQuran: d.sertifikasiAlQuran,
    createdAt: d.createdAt.toISOString(),
    updatedAt: d.updatedAt.toISOString(),
  }
}

// ============================================
// JURNAL DTO
// ============================================
export const jurnalDtoSchema = z.object({
  id: z.string(),
  delegasiId: z.string(),
  tanggal: z.string().datetime(),
  kultumDilaksanakan: z.boolean(),
  muasyarohDilaksanakan: z.boolean(),
  imamSubuh: z.boolean(),
  imamDzuhur: z.boolean(),
  imamAshar: z.boolean(),
  imamMaghrib: z.boolean(),
  imamIsya: z.boolean(),
  imamTarawihDilaksanakan: z.boolean(),
  mengajarTpqDilaksanakan: z.boolean(),
  ngajiKupingDilaksanakan: z.boolean(),
  kuliahSubuhDilaksanakan: z.boolean(),
  ziarahMakamDilaksanakan: z.boolean(),
  baktiSosialDilaksanakan: z.boolean(),
  adaKendala: z.boolean(),
  kultumIsi: z.string().nullable(),
  kultumCatatan: z.string().nullable(),
  muasyarohCatatan: z.string().nullable(),
  pelajaranTpq: z.string().nullable(),
  ngajiKupingMateri: z.string().nullable(),
  kulsubIsi: z.string().nullable(),
  kulsubCatatan: z.string().nullable(),
  ziarahCatatan: z.string().nullable(),
  baktiSosialCatatan: z.string().nullable(),
  kegiatanPositifLain: z.string().nullable(),
  kendalaCatatan: z.string().nullable(),
  catatanUmum: z.string().nullable(),
  kultumJumlahJamaah: z.number().int().nullable(),
  jumlahSantriTpq: z.number().int().nullable(),
  kulsubJumlahJamaah: z.number().int().nullable(),
  createdAt: z.string().datetime(),
})
export type JurnalDto = z.infer<typeof jurnalDtoSchema>

export function toJurnalDto(j: {
  id: string
  delegasiId: string
  tanggal: Date
  kultumDilaksanakan: boolean
  muasyarohDilaksanakan: boolean
  imamSubuh: boolean
  imamDzuhur: boolean
  imamAshar: boolean
  imamMaghrib: boolean
  imamIsya: boolean
  imamTarawihDilaksanakan: boolean
  mengajarTpqDilaksanakan: boolean
  ngajiKupingDilaksanakan: boolean
  kuliahSubuhDilaksanakan: boolean
  ziarahMakamDilaksanakan: boolean
  baktiSosialDilaksanakan: boolean
  adaKendala: boolean
  kultumIsi: string | null
  kultumCatatan: string | null
  muasyarohCatatan: string | null
  pelajaranTpq: string | null
  ngajiKupingMateri: string | null
  kulsubIsi: string | null
  kulsubCatatan: string | null
  ziarahCatatan: string | null
  baktiSosialCatatan: string | null
  kegiatanPositifLain: string | null
  kendalaCatatan: string | null
  catatanUmum: string | null
  kultumJumlahJamaah: number | null
  jumlahSantriTpq: number | null
  kulsubJumlahJamaah: number | null
  createdAt: Date
}): JurnalDto {
  return {
    id: j.id,
    delegasiId: j.delegasiId,
    tanggal: j.tanggal.toISOString(),
    kultumDilaksanakan: j.kultumDilaksanakan,
    muasyarohDilaksanakan: j.muasyarohDilaksanakan,
    imamSubuh: j.imamSubuh,
    imamDzuhur: j.imamDzuhur,
    imamAshar: j.imamAshar,
    imamMaghrib: j.imamMaghrib,
    imamIsya: j.imamIsya,
    imamTarawihDilaksanakan: j.imamTarawihDilaksanakan,
    mengajarTpqDilaksanakan: j.mengajarTpqDilaksanakan,
    ngajiKupingDilaksanakan: j.ngajiKupingDilaksanakan,
    kuliahSubuhDilaksanakan: j.kuliahSubuhDilaksanakan,
    ziarahMakamDilaksanakan: j.ziarahMakamDilaksanakan,
    baktiSosialDilaksanakan: j.baktiSosialDilaksanakan,
    adaKendala: j.adaKendala,
    kultumIsi: j.kultumIsi,
    kultumCatatan: j.kultumCatatan,
    muasyarohCatatan: j.muasyarohCatatan,
    pelajaranTpq: j.pelajaranTpq,
    ngajiKupingMateri: j.ngajiKupingMateri,
    kulsubIsi: j.kulsubIsi,
    kulsubCatatan: j.kulsubCatatan,
    ziarahCatatan: j.ziarahCatatan,
    baktiSosialCatatan: j.baktiSosialCatatan,
    kegiatanPositifLain: j.kegiatanPositifLain,
    kendalaCatatan: j.kendalaCatatan,
    catatanUmum: j.catatanUmum,
    kultumJumlahJamaah: j.kultumJumlahJamaah,
    jumlahSantriTpq: j.jumlahSantriTpq,
    kulsubJumlahJamaah: j.kulsubJumlahJamaah,
    createdAt: j.createdAt.toISOString(),
  }
}

// ============================================
// LAPORAN SIDAK DTO
// ============================================
export const laporanSidakDtoSchema = z.object({
  id: z.string(),
  delegasiId: z.string(),
  penilaiId: z.string(),
  tanggalSidak: z.string().datetime(),
  kondisiKegiatan: z.string(),
  kondisiDelegasi: z.string(),
  kendala: z.string().nullable(),
  rekomendasi: z.string().nullable(),
  createdAt: z.string().datetime(),
})
export type LaporanSidakDto = z.infer<typeof laporanSidakDtoSchema>

export function toLaporanSidakDto(l: {
  id: string
  delegasiId: string
  penilaiId: string
  tanggalSidak: Date
  kondisiKegiatan: string
  kondisiDelegasi: string
  kendala: string | null
  rekomendasi: string | null
  createdAt: Date
}): LaporanSidakDto {
  return {
    id: l.id,
    delegasiId: l.delegasiId,
    penilaiId: l.penilaiId,
    tanggalSidak: l.tanggalSidak.toISOString(),
    kondisiKegiatan: l.kondisiKegiatan,
    kondisiDelegasi: l.kondisiDelegasi,
    kendala: l.kendala,
    rekomendasi: l.rekomendasi,
    createdAt: l.createdAt.toISOString(),
  }
}

// ============================================
// REQUEST SCHEMAS
// ============================================
export const createTitikMukimRequestSchema = z.object({
  nama: z.string().trim().min(2).max(200),
  alamat: z.string().trim().min(5),
  provinsi: z.string().trim().min(2),
  kabupaten: z.string().trim().min(2),
  kecamatan: z.string().trim().min(2),
  desa: z.string().trim().min(2),
  dusun: z.string().trim().max(100).optional(),
  picNama: z.string().trim().max(200).optional(),
  picNoHp: z.string().trim().max(30).optional(),
  kapasitas: z.coerce.number().int().positive().optional(),
})

export const updateTitikMukimRequestSchema = createTitikMukimRequestSchema.partial()

export const createTitikDakwahRequestSchema = z.object({
  nama: z.string().trim().min(2).max(200),
  alamat: z.string().trim().min(5),
  provinsi: z.string().trim().min(2),
  kabupaten: z.string().trim().min(2),
  kecamatan: z.string().trim().min(2),
  desa: z.string().trim().min(2),
  dusun: z.string().trim().max(100).optional(),
  tipeDakwah: z.enum(['MASJID', 'MUSHOLA', 'LANGGAR', 'LAINNYA']).optional(),
  picNama: z.string().trim().max(200).optional(),
  picNoHp: z.string().trim().max(30).optional(),
  titikMukimId: z.string().trim().optional(),
})

export const updateTitikDakwahRequestSchema = createTitikDakwahRequestSchema.partial()

export const createDelegasiRequestSchema = z.object({
  titikMukimId: z.string().trim().min(1),
  titikDakwahId: z.string().trim().min(1),
  userId: z.string().trim().min(1),
  namaLengkap: z.string().trim().min(2).max(200),
  noHp: z.string().trim().min(5).max(30),
  asalPondok: z.string().trim().max(200).optional(),
  kategoriDelegasi: z.enum(['WAJIB', 'NORMAL', 'QODLO']).optional(),
  sertifikasiAlQuran: z.boolean().optional(),
})

export const createJurnalRequestSchema = z.object({
  delegasiId: z.string().trim().min(1),
  tanggal: z.union([z.string().datetime(), z.string().min(1)]),
  kultumDilaksanakan: z.boolean().optional(),
  muasyarohDilaksanakan: z.boolean().optional(),
  imamSubuh: z.boolean().optional(),
  imamDzuhur: z.boolean().optional(),
  imamAshar: z.boolean().optional(),
  imamMaghrib: z.boolean().optional(),
  imamIsya: z.boolean().optional(),
  imamTarawihDilaksanakan: z.boolean().optional(),
  mengajarTpqDilaksanakan: z.boolean().optional(),
  ngajiKupingDilaksanakan: z.boolean().optional(),
  kuliahSubuhDilaksanakan: z.boolean().optional(),
  ziarahMakamDilaksanakan: z.boolean().optional(),
  baktiSosialDilaksanakan: z.boolean().optional(),
  adaKendala: z.boolean().optional(),
  kultumIsi: z.string().trim().max(2000).optional(),
  kultumCatatan: z.string().trim().max(2000).optional(),
  muasyarohCatatan: z.string().trim().max(2000).optional(),
  pelajaranTpq: z.string().trim().max(2000).optional(),
  ngajiKupingMateri: z.string().trim().max(2000).optional(),
  kulsubIsi: z.string().trim().max(2000).optional(),
  kulsubCatatan: z.string().trim().max(2000).optional(),
  ziarahCatatan: z.string().trim().max(2000).optional(),
  baktiSosialCatatan: z.string().trim().max(2000).optional(),
  kegiatanPositifLain: z.string().trim().max(2000).optional(),
  kendalaCatatan: z.string().trim().max(2000).optional(),
  catatanUmum: z.string().trim().max(2000).optional(),
  kultumJumlahJamaah: z.number().int().min(0).optional(),
  jumlahSantriTpq: z.number().int().min(0).optional(),
  kulsubJumlahJamaah: z.number().int().min(0).optional(),
})

export const createLaporanSidakRequestSchema = z.object({
  delegasiId: z.string().trim().min(1),
  tanggalSidak: z.union([z.string().datetime(), z.string().min(1)]),
  kondisiKegiatan: z.string().trim().min(5),
  kondisiDelegasi: z.string().trim().min(5),
  kendala: z.string().trim().max(2000).optional(),
  rekomendasi: z.string().trim().max(2000).optional(),
})

export const listQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  titikMukimId: z.string().optional(),
  titikDakwahId: z.string().optional(),
  delegasiId: z.string().optional(),
  provinsi: z.string().optional(),
  kabupaten: z.string().optional(),
})

export const idParamSchema = z.object({ id: z.string().trim().min(1) })

// ============================================
// MEDIATOR DTO
// ============================================
export const mediatorDtoSchema = z.object({
  id: z.string(),
  nama: z.string(),
  noHp: z.string(),
  email: z.string().nullable(),
  alamat: z.string().nullable(),
  kecamatan: z.string(),
  kabupaten: z.string(),
  provinsi: z.string(),
  peran: z.enum(['PENGHUBUNG', 'PENGANTAR', 'PENGELOL']),
  status: z.enum(['AKTIF', 'TIDAK_AKTIF']),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})
export type MediatorDto = z.infer<typeof mediatorDtoSchema>

export function toMediatorDto(m: {
  id: string
  nama: string
  noHp: string
  email: string | null
  alamat: string | null
  kecamatan: string
  kabupaten: string
  provinsi: string
  peran: 'PENGHUBUNG' | 'PENGANTAR' | 'PENGELOL'
  status: 'AKTIF' | 'TIDAK_AKTIF'
  createdAt: Date
  updatedAt: Date
}): MediatorDto {
  return {
    id: m.id,
    nama: m.nama,
    noHp: m.noHp,
    email: m.email,
    alamat: m.alamat,
    kecamatan: m.kecamatan,
    kabupaten: m.kabupaten,
    provinsi: m.provinsi,
    peran: m.peran,
    status: m.status,
    createdAt: m.createdAt.toISOString(),
    updatedAt: m.updatedAt.toISOString(),
  }
}

// ============================================
// BASECAMP DTO
// ============================================
export const basecampDtoSchema = z.object({
  id: z.string(),
  nama: z.string(),
  alamat: z.string(),
  provinsi: z.string(),
  kabupaten: z.string(),
  kecamatan: z.string(),
  dusun: z.string().nullable(),
  kapasitas: z.number().int(),
  penanggungJawab: z.string().nullable(),
  noHp: z.string().nullable(),
  status: z.enum(['AKTIF', 'TIDAK_AKTIF', 'DISELESAI']),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})
export type BasecampDto = z.infer<typeof basecampDtoSchema>

export function toBasecampDto(b: {
  id: string
  nama: string
  alamat: string
  provinsi: string
  kabupaten: string
  kecamatan: string
  dusun: string | null
  kapasitas: number
  penanggungJawab: string | null
  noHp: string | null
  status: 'AKTIF' | 'TIDAK_AKTIF' | 'DISELESAI'
  createdAt: Date
  updatedAt: Date
}): BasecampDto {
  return {
    id: b.id,
    nama: b.nama,
    alamat: b.alamat,
    provinsi: b.provinsi,
    kabupaten: b.kabupaten,
    kecamatan: b.kecamatan,
    dusun: b.dusun,
    kapasitas: b.kapasitas,
    penanggungJawab: b.penanggungJawab,
    noHp: b.noHp,
    status: b.status,
    createdAt: b.createdAt.toISOString(),
    updatedAt: b.updatedAt.toISOString(),
  }
}

// ============================================
// MEDIATOR REQUESTS
// ============================================
export const createMediatorRequestSchema = z.object({
  nama: z.string().trim().min(2).max(200),
  noHp: z.string().trim().min(5).max(30),
  email: z.string().email().optional(),
  alamat: z.string().trim().max(500).optional(),
  kecamatan: z.string().trim().min(2),
  kabupaten: z.string().trim().min(2),
  provinsi: z.string().trim().min(2),
  peran: z.enum(['PENGHUBUNG', 'PENGANTAR', 'PENGELOL']).optional(),
  status: z.enum(['AKTIF', 'TIDAK_AKTIF']).optional(),
})

export const createDelegasiMediatorRequestSchema = z.object({
  delegasiId: z.string().trim().min(1),
  mediatorId: z.string().trim().min(1),
  tanggal: z.union([z.string().datetime(), z.string().min(1)]),
  aktivitas: z.string().trim().max(2000).optional(),
})

// ============================================
// BASECAMP REQUESTS
// ============================================
export const createBasecampRequestSchema = z.object({
  nama: z.string().trim().min(3).max(200),
  alamat: z.string().trim().min(5),
  provinsi: z.string().trim().min(2),
  kabupaten: z.string().trim().min(2),
  kecamatan: z.string().trim().min(2),
  dusun: z.string().trim().max(100).optional(),
  kapasitas: z.coerce.number().int().positive().optional(),
  penanggungJawab: z.string().trim().max(200).optional(),
  noHp: z.string().trim().max(30).optional(),
  status: z.enum(['AKTIF', 'TIDAK_AKTIF', 'DISELESAI']).optional(),
})

export const createDelegasiBasecampRequestSchema = z.object({
  delegasiId: z.string().trim().min(1),
  basecampId: z.string().trim().min(1),
  tanggalMasuk: z.union([z.string().datetime(), z.string().min(1)]),
  tanggalKeluar: z.union([z.string().datetime(), z.string().min(1)]).optional(),
  keterangan: z.string().trim().max(2000).optional(),
})
