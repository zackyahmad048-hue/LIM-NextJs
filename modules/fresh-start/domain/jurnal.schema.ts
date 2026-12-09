import { z } from 'zod'

export const stringOptional = z.string().trim().max(2000).optional().or(z.literal('')).transform((val) => (val === '' ? undefined : val))

const sentenceCase = (value: string) => {
  const t = value.trim().toLowerCase()
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : t
}
const upperCase = (value: string) => value.trim().toUpperCase()
const optUpper = z
  .string()
  .trim()
  .max(200)
  .optional()
  .or(z.literal(''))
  .transform((val) => (val === '' || val === undefined ? undefined : upperCase(val)))
const optText = (max = 200) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .or(z.literal(''))
    .transform((val) => (val === '' || val === undefined ? undefined : val))

export const UNIT_PONDOK_OPTIONS = [
  'PPHMC',
  'PPHMA',
  'PPHMS',
  'PP AL GHUROBA',
  'PP ALBAQOROH',
  'PPHMP',
  'PPMQ',
  'PPHY',
  'PP AR RISALAH',
] as const

// Profil delegasi (rancangan E-Jurnal: diisi saat pendaftaran akun).
export const profilDelegasiSchema = z
  .object({
    namaDelegasi: z.string().trim().min(1, 'Nama delegasi wajib diisi').max(200).transform(sentenceCase),
    panitiaSafariDaerahId: z.string().min(1, 'Pilih panitia safari daerah'),
    asalDaerah: optText(),
    jenisPondok: z.union([z.enum(['INDUK', 'UNIT']), z.literal('')]).optional().transform((v) => (v === '' || v === undefined ? undefined : v)),
    himpunanPelajar: optUpper,
    unitPondok: z.union([z.enum(UNIT_PONDOK_OPTIONS), z.literal('')]).optional().transform((v) => (v === '' || v === undefined ? undefined : v)),
    kamar: optUpper,
    titikDakwah: z.string().trim().min(1, 'Titik dakwah wajib diisi').max(200),
    titikMukim: z.string().trim().min(1, 'Titik mukim wajib diisi').max(200),
    dusun: optText(),
    rtRw: optText(20),
    desa: optText(),
    kecamatan: optText(),
    kabupatenKota: optText(),
    namaMediator: z.string().trim().min(1, 'Nama mediator wajib diisi').max(200),
  })
  .superRefine((val, ctx) => {
    if (val.jenisPondok === 'INDUK' && !val.himpunanPelajar) {
      ctx.addIssue({ code: 'custom', path: ['himpunanPelajar'], message: 'Himpunan pelajar wajib diisi untuk pondok induk' })
    }
    if (val.jenisPondok === 'UNIT' && !val.unitPondok) {
      ctx.addIssue({ code: 'custom', path: ['unitPondok'], message: 'Unit pondok wajib dipilih' })
    }
  })

export type ProfilDelegasiInput = z.infer<typeof profilDelegasiSchema>
export const delegasiBaruSchema = profilDelegasiSchema
export type DelegasiBaruInput = ProfilDelegasiInput

const wajibBila = (
  ctx: z.RefinementCtx,
  condition: boolean,
  value: unknown,
  path: string[],
  message: string,
) => {
  if (condition && (value === undefined || value === '')) {
    ctx.addIssue({ code: 'custom', path, message })
  }
}

// Komplemen jurnal harian (rancangan E-Jurnal Owner A–C).
export const jurnalSchema = z
  .object({
    delegasiId: z.string().trim().min(1, 'Delegasi wajib dipilih'),
    tanggal: z.preprocess(
      (val) => (val instanceof Date ? val : new Date(val as string)),
      z.date()
    ),
    kultum: z.object({
      dilaksanakan: z.boolean(),
      isi: stringOptional,
      jumlahJamaah: z.number().int().min(0).optional().or(z.literal(0)),
      catatan: stringOptional,
    }),
    muasyaroh: z.object({
      dilaksanakan: z.boolean(),
      catatan: stringOptional,
    }),
    imam: z.object({
      subuh: z.boolean(),
      dzuhur: z.boolean(),
      ashar: z.boolean(),
      maghrib: z.boolean(),
      isya: z.boolean(),
    }),
    tarawih: z.object({
      dilaksanakan: z.boolean(),
    }),
    tpq: z.object({
      dilaksanakan: z.boolean(),
      jumlahSantri: z.number().int().min(0).optional().or(z.literal(0)),
      pelajaran: z.string().trim().max(200).optional().or(z.literal('')).transform((val) => (val === '' ? undefined : val)),
    }),
    ngajiKuping: z.object({
      dilaksanakan: z.boolean(),
      materi: stringOptional,
    }),
    kuliahSubuh: z.object({
      dilaksanakan: z.boolean(),
      isi: stringOptional,
      jumlahJamaah: z.number().int().min(0).optional().or(z.literal(0)),
      catatan: stringOptional,
    }),
    ziarah: z.object({
      dilaksanakan: z.boolean(),
      catatan: stringOptional,
    }),
    bakti: z.object({
      dilaksanakan: z.boolean(),
      catatan: stringOptional,
    }),
    kegiatanPositifLain: stringOptional,
    kendala: z.object({
      ada: z.boolean(),
      catatan: stringOptional,
    }),
    catatanUmum: stringOptional,
  })
  .superRefine((val, ctx) => {
    wajibBila(ctx, val.kultum.dilaksanakan, val.kultum.isi, ['kultum', 'isi'], 'Materi kultum wajib diisi bila kultum dilaksanakan')
    wajibBila(ctx, val.muasyaroh.dilaksanakan, val.muasyaroh.catatan, ['muasyaroh', 'catatan'], 'Muasyaroh/anj angsana ke siapa wajib diisi')
    wajibBila(ctx, val.tpq.dilaksanakan, val.tpq.pelajaran, ['tpq', 'pelajaran'], 'Materi TPQ wajib diisi bila mengajar TPQ')
    wajibBila(ctx, val.tpq.dilaksanakan, val.tpq.jumlahSantri, ['tpq', 'jumlahSantri'], 'Jumlah santri wajib diisi bila mengajar TPQ')
    wajibBila(ctx, val.ngajiKuping.dilaksanakan, val.ngajiKuping.materi, ['ngajiKuping', 'materi'], 'Materi ngaji kuping wajib diisi')
    wajibBila(ctx, val.kuliahSubuh.dilaksanakan, val.kuliahSubuh.isi, ['kuliahSubuh', 'isi'], 'Materi kuliah subuh wajib diisi')
    wajibBila(ctx, val.ziarah.dilaksanakan, val.ziarah.catatan, ['ziarah', 'catatan'], 'Ziarah ke makam siapa dan kapan wajib diisi')
    wajibBila(ctx, val.bakti.dilaksanakan, val.bakti.catatan, ['bakti', 'catatan'], 'Bentuk bakti sosial wajib diisi')
  })

export type JurnalInput = z.infer<typeof jurnalSchema>

// FormData browser mengirim kunci bertitik ("kultum.dilaksanakan"),
// checkbox hanya hadir bila dicentang ("on"), dan angka sebagai string.
// Ubah ke bentuk {delegasiId, panitiaSafariDaerahId, tanggal, profil, jurnal}
// yang divalidasi profilDelegasiSchema + jurnalSchema oleh action.
export function jurnalDariFormData(raw: Record<string, unknown>) {
  const str = (key: string) => (typeof raw[key] === 'string' ? raw[key] : undefined)
  const bool = (key: string) => raw[key] === 'on' || raw[key] === 'true'
  const num = (key: string) => {
    const v = raw[key]
    if (v === undefined || v === '') return undefined
    const n = Number(v)
    return Number.isFinite(n) ? n : undefined
  }

  const kendalaCatatan = str('kendala.catatan')

  return {
    delegasiId: str('delegasiId') ?? '',
    panitiaSafariDaerahId: str('panitiaSafariDaerahId') ?? '',
    tanggal: str('tanggal'),
    profil: {
      namaDelegasi: str('namaDelegasi'),
      panitiaSafariDaerahId: str('panitiaSafariDaerahId'),
      asalDaerah: str('asalDaerah'),
      jenisPondok: str('jenisPondok'),
      himpunanPelajar: str('himpunanPelajar'),
      unitPondok: str('unitPondok'),
      kamar: str('kamar'),
      titikDakwah: str('titikDakwah'),
      titikMukim: str('titikMukim'),
      dusun: str('dusun'),
      rtRw: str('rtRw'),
      desa: str('desa'),
      kecamatan: str('kecamatan'),
      kabupatenKota: str('kabupatenKota'),
      namaMediator: str('namaMediator'),
    },
    jurnal: {
      tanggal: str('tanggal'),
      kultum: {
        dilaksanakan: bool('kultum.dilaksanakan'),
        isi: str('kultum.isi'),
        jumlahJamaah: num('kultum.jumlahJamaah'),
        catatan: str('kultum.catatan'),
      },
      muasyaroh: {
        dilaksanakan: bool('muasyaroh.dilaksanakan'),
        catatan: str('muasyaroh.catatan'),
      },
      imam: {
        subuh: bool('imam.subuh'),
        dzuhur: bool('imam.dzuhur'),
        ashar: bool('imam.ashar'),
        maghrib: bool('imam.maghrib'),
        isya: bool('imam.isya'),
      },
      tarawih: { dilaksanakan: bool('tarawih.dilaksanakan') },
      tpq: {
        dilaksanakan: bool('tpq.dilaksanakan'),
        jumlahSantri: num('tpq.jumlahSantri'),
        pelajaran: str('tpq.pelajaran'),
      },
      ngajiKuping: {
        dilaksanakan: bool('ngajiKuping.dilaksanakan'),
        materi: str('ngajiKuping.materi'),
      },
      kuliahSubuh: {
        dilaksanakan: bool('kuliahSubuh.dilaksanakan'),
        isi: str('kuliahSubuh.isi'),
        jumlahJamaah: num('kuliahSubuh.jumlahJamaah'),
        catatan: str('kuliahSubuh.catatan'),
      },
      ziarah: {
        dilaksanakan: bool('ziarah.dilaksanakan'),
        catatan: str('ziarah.catatan'),
      },
      bakti: {
        dilaksanakan: bool('bakti.dilaksanakan'),
        catatan: str('bakti.catatan'),
      },
      kegiatanPositifLain: str('kegiatanPositifLain'),
      kendala: {
        ada: Boolean(kendalaCatatan?.trim()),
        catatan: kendalaCatatan,
      },
      catatanUmum: str('catatanUmum'),
    },
  }
}

export const jurnalDefault = {
  kultum: {
    dilaksanakan: false,
    isi: undefined as string | undefined,
    jumlahJamaah: undefined as number | undefined,
    catatan: undefined as string | undefined,
  },
  muasyaroh: { dilaksanakan: false, catatan: undefined },
  imam: { subuh: false, dzuhur: false, ashar: false, maghrib: false, isya: false },
  tarawih: { dilaksanakan: false },
  tpq: { dilaksanakan: false, jumlahSantri: undefined, pelajaran: undefined },
  ngajiKuping: { dilaksanakan: false, materi: undefined },
  kuliahSubuh: { dilaksanakan: false, isi: undefined, jumlahJamaah: undefined, catatan: undefined },
  ziarah: { dilaksanakan: false, catatan: undefined },
  bakti: { dilaksanakan: false, catatan: undefined },
  kegiatanPositifLain: undefined as string | undefined,
  kendala: { ada: false, catatan: undefined },
  catatanUmum: undefined as string | undefined,
}
