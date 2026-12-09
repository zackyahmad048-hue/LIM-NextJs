import { z } from 'zod'
import { StatusDelegasiSafari, TipeDakwah } from '@/generated/client'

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
  tipeDakwah: z.nativeEnum(TipeDakwah),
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
  status: z.nativeEnum(StatusDelegasiSafari),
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
  status: StatusDelegasiSafari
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
  kegiatan: z.string(),
  jenisKegiatan: z.enum([
    'KULTUM',
    'MUASAROH',
    'IMAM_TARAWIH',
    'TPQ_MADIN',
    'NGAJI_KUPING',
    'KUPPUR_HAI',
    'ZIARAH',
    'BAKTIF_SOSIAL',
    'KEGIATAN_LAINNYA'
  ]),
  lokasi: z.enum(['TITIK_MUKIM', 'TITIK_DAKWAH']),
  jumlahJamaah: z.number().int().nullable(),
  catatan: z.string().nullable(),
  dikirimKePusat: z.boolean(),
  tanggalDikirim: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
})
export type JurnalDto = z.infer<typeof jurnalDtoSchema>

export function toJurnalDto(j: {
  id: string
  delegasiId: string
  tanggal: Date
  kegiatan: string
  jenisKegiatan: 'KULTUM' | 'MUASAROH' | 'IMAM_TARAWIH' | 'TPQ_MADIN' | 'NGAJI_KUPING' | 'KUPPUR_HAI' | 'ZIARAH' | 'BAKTIF_SOSIAL' | 'KEGIATAN_LAINNYA'
  lokasi: 'TITIK_MUKIM' | 'TITIK_DAKWAH'
  jumlahJamaah: number | null
  catatan: string | null
  dikirimKePusat: boolean
  tanggalDikirim: Date | null
  createdAt: Date
}): JurnalDto {
  return {
    id: j.id,
    delegasiId: j.delegasiId,
    tanggal: j.tanggal.toISOString(),
    kegiatan: j.kegiatan,
    jenisKegiatan: j.jenisKegiatan,
    lokasi: j.lokasi,
    jumlahJamaah: j.jumlahJamaah,
    catatan: j.catatan,
    dikirimKePusat: j.dikirimKePusat,
    tanggalDikirim: j.tanggalDikirim?.toISOString() || null,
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
  kegiatan: z.string().trim().min(5),
  jenisKegiatan: z.enum([
    'KULTUM',
    'MUASAROH',
    'IMAM_TARAWIH',
    'TPQ_MADIN',
    'NGAJI_KUPING',
    'KUPPUR_HAI',
    'ZIARAH',
    'BAKTIF_SOSIAL',
    'KEGIATAN_LAINNYA'
  ]),
  lokasi: z.enum(['TITIK_MUKIM', 'TITIK_DAKWAH']),
  jumlahJamaah: z.number().int().min(0).optional(),
  catatan: z.string().trim().max(2000).optional(),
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

// ============================================
// LAPORAN 5 DTO
// ============================================
export const laporan5DtoSchema = z.object({
  id: z.string(),
  unitId: z.string().nullable(),
  nomor: z.number().int(),
  judul: z.string(),
  isi: z.string(),
  tanggal: z.string().datetime(),
  status: z.enum(['DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK']),
  createdById: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})
export type Laporan5Dto = z.infer<typeof laporan5DtoSchema>

export function toLaporan5Dto(l: {
  id: string
  unitId: string | null
  nomor: number
  judul: string
  isi: string
  tanggal: Date
  status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'
  createdById: string
  createdAt: Date
  updatedAt: Date
}): Laporan5Dto {
  return {
    id: l.id,
    unitId: l.unitId,
    nomor: l.nomor,
    judul: l.judul,
    isi: l.isi,
    tanggal: l.tanggal.toISOString(),
    status: l.status,
    createdById: l.createdById,
    createdAt: l.createdAt.toISOString(),
    updatedAt: l.updatedAt.toISOString(),
  }
}

// ============================================
// LAPORAN 5 REQUESTS
// ============================================
export const createLaporan5RequestSchema = z.object({
  unitId: z.string().trim().optional(),
  nomor: z.coerce.number().int().min(1).max(5),
  judul: z.string().trim().min(5).max(200),
  isi: z.string().trim().min(10),
  tanggal: z.union([z.string().datetime(), z.string().min(1)]),
  status: z.enum(['DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK']).optional(),
})

export const updateLaporan5StatusRequestSchema = z.object({
  id: z.string().trim().min(1),
  status: z.enum(['DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK']),
})

// avoid unused import lint in some setups
void (0 as unknown as TipeDakwah)