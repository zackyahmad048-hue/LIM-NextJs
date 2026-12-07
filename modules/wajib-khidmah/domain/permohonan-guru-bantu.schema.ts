// Form publik permohonan guru bantu — tanpa login, hasilnya PermohonanGuruBantu berstatus DIAJUKAN.
// Nilai enum mengikuti prisma/schema.prisma (StatusPeran, LokasiMadrasah, JenisPendidikan, BahasaKitab, BahasaPengantar).
import { z } from 'zod'

export const STATUS_PERAN = ['ALUMNI_LIRBOYO', 'BUKAN_ALUMNI', 'WALI_SANTRI', 'LAINNYA'] as const
export const LOKASI_MADRASAH = ['DALAM_PESANTREN', 'LUAR_PESANTREN'] as const
export const JENIS_PENDIDIKAN = [
  'TPQ',
  'MADRASAH_DINIYAH',
  'MI',
  'MTS',
  'MA',
  'SD_PESANTREN',
  'SMP_PESANTREN',
  'SMA_PESANTREN',
  'KMI',
  'PDF',
  'LAINNYA',
] as const
export const BAHASA_KITAB = ['JAWA', 'MADURA', 'SUNDA', 'LAINNYA'] as const
export const BAHASA_PENGANTAR = ['INDONESIA', 'LAINNYA'] as const
export const JENIS_KEAHLIAN = ['SALAF', 'MODERN', 'LAINNYA'] as const

export const STATUS_PERAN_LABEL: Record<(typeof STATUS_PERAN)[number], string> = {
  ALUMNI_LIRBOYO: 'Alumni Lirboyo',
  BUKAN_ALUMNI: 'Bukan alumni',
  WALI_SANTRI: 'Wali santri',
  LAINNYA: 'Lainnya',
}
export const LOKASI_MADRASAH_LABEL: Record<(typeof LOKASI_MADRASAH)[number], string> = {
  DALAM_PESANTREN: 'Di dalam pesantren',
  LUAR_PESANTREN: 'Di luar pesantren',
}
export const JENIS_PENDIDIKAN_LABEL: Record<(typeof JENIS_PENDIDIKAN)[number], string> = {
  TPQ: 'TPQ',
  MADRASAH_DINIYAH: 'Madrasah Diniyah',
  MI: 'MI',
  MTS: 'MTs',
  MA: 'MA',
  SD_PESANTREN: 'SD Pesantren',
  SMP_PESANTREN: 'SMP Pesantren',
  SMA_PESANTREN: 'SMA Pesantren',
  KMI: 'KMI',
  PDF: 'PDF (Pendidikan Diniyah Formal)',
  LAINNYA: 'Lainnya',
}
export const BAHASA_KITAB_LABEL: Record<(typeof BAHASA_KITAB)[number], string> = {
  JAWA: 'Jawa',
  MADURA: 'Madura',
  SUNDA: 'Sunda',
  LAINNYA: 'Lainnya',
}
export const BAHASA_PENGANTAR_LABEL: Record<(typeof BAHASA_PENGANTAR)[number], string> = {
  INDONESIA: 'Indonesia',
  LAINNYA: 'Lainnya',
}
export const JENIS_KEAHLIAN_LABEL: Record<(typeof JENIS_KEAHLIAN)[number], string> = {
  SALAF: 'Salaf',
  MODERN: 'Modern',
  LAINNYA: 'Lainnya',
}

// --- Berkas ---
// Batas ukuran mengikuti keputusan proyek: gambar maks 2 MB, PDF maks 5 MB.
export const UPLOAD_PURPOSE = 'permohonan-guru-bantu'
export const UPLOAD_RULES = {
  foto: { contentTypes: ['image/jpeg', 'image/png'], maxBytes: 2 * 1024 * 1024 },
  dokumen: { contentTypes: ['application/pdf'], maxBytes: 5 * 1024 * 1024 },
} as const
export type UploadKind = keyof typeof UPLOAD_RULES

const EXT_BY_TYPE: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'application/pdf': 'pdf' }
export function extensionFor(contentType: string): string | undefined {
  return EXT_BY_TYPE[contentType]
}

export const presignPermohonanUploadSchema = z
  .object({
    kind: z.enum(['foto', 'dokumen']),
    contentType: z.string(),
    size: z.number().int().positive(),
  })
  .superRefine((v, ctx) => {
    const rule = UPLOAD_RULES[v.kind]
    if (!(rule.contentTypes as readonly string[]).includes(v.contentType)) {
      ctx.addIssue({
        code: 'custom',
        path: ['contentType'],
        message: v.kind === 'foto' ? 'Foto harus JPG atau PNG' : 'Dokumen harus PDF',
      })
    }
    if (v.size > rule.maxBytes) {
      ctx.addIssue({
        code: 'custom',
        path: ['size'],
        message: v.kind === 'foto' ? 'Ukuran foto maksimal 2 MB' : 'Ukuran PDF maksimal 5 MB',
      })
    }
  })
export type PresignPermohonanUploadInput = z.infer<typeof presignPermohonanUploadSchema>

const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
const fotoKeyPattern = new RegExp(`^uploads/${UPLOAD_PURPOSE}/\\d{4}/${UUID}\\.(jpg|png)$`)
const pdfKeyPattern = new RegExp(`^uploads/${UPLOAD_PURPOSE}/\\d{4}/${UUID}\\.pdf$`)

const fotoKey = z.string({ error: 'Foto wajib diunggah' }).regex(fotoKeyPattern, 'Foto wajib diunggah')
const pdfKey = z.string({ error: 'Dokumen PDF wajib diunggah' }).regex(pdfKeyPattern, 'Dokumen PDF wajib diunggah')

// --- Field teks ---
const wajib = (label: string, max = 200) =>
  z.string({ error: `${label} wajib diisi` }).trim().min(1, `${label} wajib diisi`).max(max, `${label} terlalu panjang`)

const opsional = (max = 200) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined))

const telepon = (label: string) =>
  z
    .string({ error: `${label} wajib diisi` })
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{7,19}$/, `${label} tidak valid`)

const jumlah = (label: string, min = 0) =>
  z.coerce
    .number({ error: `${label} harus berupa angka` })
    .int(`${label} harus bilangan bulat`)
    .min(min, min > 0 ? `${label} minimal ${min}` : `${label} tidak boleh negatif`)
    .max(100000, `${label} terlalu besar`)

const tahun = z
  .string()
  .trim()
  .regex(/^(19|20)\d{2}$/, 'Tulis tahun 4 digit, mis. 2008')
  .optional()
  .or(z.literal('').transform(() => undefined))

function refinePeran(
  v: { status: string; alumniTahun?: string; statusLainnya?: string },
  ctx: z.RefinementCtx,
  prefix: 'Pengasuh' | 'PJ'
) {
  if (v.status === 'ALUMNI_LIRBOYO' && !v.alumniTahun) {
    ctx.addIssue({ code: 'custom', path: [`alumniTahun${prefix}`], message: 'Tahun alumni wajib diisi' })
  }
  if (v.status === 'LAINNYA' && !v.statusLainnya) {
    ctx.addIssue({ code: 'custom', path: [`status${prefix}Lainnya`], message: 'Jelaskan statusnya' })
  }
}

export const submitPermohonanGuruBantuSchema = z
  .object({
    namaLembagaPendidikan: wajib('Nama lembaga'),
    rtRw: wajib('RT/RW', 20),
    desaKelurahan: wajib('Desa/kelurahan', 100),
    kecamatan: wajib('Kecamatan', 100),
    kabupatenKota: wajib('Kabupaten/kota', 100),
    provinsi: wajib('Provinsi', 100),
    noTeleponLembaga: telepon('Nomor telepon lembaga'),
    mediaSosial: opsional(200),

    namaPengasuh: wajib('Nama pengasuh'),
    statusPengasuh: z.enum(STATUS_PERAN, { error: 'Pilih status pengasuh' }),
    alumniTahunPengasuh: tahun,
    statusPengasuhLainnya: opsional(100),
    noHpPengasuh: telepon('Nomor HP pengasuh'),
    fotoPengasuhUrl: fotoKey,

    namaPJ: wajib('Nama penanggung jawab'),
    statusPJ: z.enum(STATUS_PERAN, { error: 'Pilih status penanggung jawab' }),
    alumniTahunPJ: tahun,
    statusPJLainnya: opsional(100),
    noHpPJ: telepon('Nomor HP penanggung jawab'),
    fotoPJUrl: fotoKey,

    lokasiMadrasah: z.enum(LOKASI_MADRASAH, { error: 'Pilih lokasi madrasah' }),
    jenisPendidikan: z.array(z.enum(JENIS_PENDIDIKAN)).min(1, 'Pilih minimal satu jenis pendidikan'),
    bahasaKitab: z.array(z.enum(BAHASA_KITAB)).min(1, 'Pilih minimal satu bahasa makna kitab'),
    bahasaPengantar: z.array(z.enum(BAHASA_PENGANTAR)).min(1, 'Pilih minimal satu bahasa pengantar'),
    jenisKeahlian: z.enum(JENIS_KEAHLIAN, { error: 'Pilih jenis keahlian calon guru' }),
    jumlahPengurusPutra: jumlah('Jumlah pengurus putra'),
    jumlahPengurusPutri: jumlah('Jumlah pengurus putri'),
    jumlahSantriPutra: jumlah('Jumlah santri putra'),
    jumlahSantriPutri: jumlah('Jumlah santri putri'),

    jumlahGuruDiminta: jumlah('Jumlah guru yang diminta', 1),
    tugasDiamanatkan: wajib('Tugas yang diamanatkan', 2000),
    kitabAkanDiajarkan: wajib('Kitab yang akan diajarkan', 2000),
    catatanCalonGuru: wajib('Catatan untuk calon guru', 2000),
    filePdfUrl: pdfKey,
  })
  .superRefine((v, ctx) => {
    refinePeran(
      { status: v.statusPengasuh, alumniTahun: v.alumniTahunPengasuh, statusLainnya: v.statusPengasuhLainnya },
      ctx,
      'Pengasuh'
    )
    refinePeran({ status: v.statusPJ, alumniTahun: v.alumniTahunPJ, statusLainnya: v.statusPJLainnya }, ctx, 'PJ')
  })
  .transform((v) => ({
    ...v,
    // Field pelengkap hanya disimpan bila relevan dengan status yang dipilih.
    alumniTahunPengasuh: v.statusPengasuh === 'ALUMNI_LIRBOYO' ? v.alumniTahunPengasuh : undefined,
    statusPengasuhLainnya: v.statusPengasuh === 'LAINNYA' ? v.statusPengasuhLainnya : undefined,
    alumniTahunPJ: v.statusPJ === 'ALUMNI_LIRBOYO' ? v.alumniTahunPJ : undefined,
    statusPJLainnya: v.statusPJ === 'LAINNYA' ? v.statusPJLainnya : undefined,
  }))

export type SubmitPermohonanGuruBantuInput = z.infer<typeof submitPermohonanGuruBantuSchema>

const ARRAY_FIELDS = ['jenisPendidikan', 'bahasaKitab', 'bahasaPengantar'] as const

/** FormData → objek mentah; field multi-pilihan dikumpulkan dengan getAll. */
export function permohonanFormDataToObject(formData: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [key, value] of formData.entries()) {
    if (typeof value !== 'string') continue
    if ((ARRAY_FIELDS as readonly string[]).includes(key)) continue
    out[key] = value
  }
  for (const key of ARRAY_FIELDS) out[key] = formData.getAll(key).filter((v) => typeof v === 'string')
  return out
}
