// e2e/safari-db.ts
// Helper DB untuk spec E2E Safari: menyiapkan/membersihkan data uji.
// WAJIB: hanya boleh menulis ke branch uji (keputusan Owner issue #45).
// Daftar host yang boleh ditulis ditentukan eksplisit lewat E2E_DB_HOST_ALLOWLIST.
import { prisma } from '../lib/prisma'
import { runWithTenantContext } from '../lib/tenant-context'

const PUSAT = { scope: 'PUSAT' as const, unitId: null, userId: null }

/** Prefix unik per run: fixture antar eksekusi tidak saling tabrakan. */
export const PREFIX_E2E = `e2e-safari-${Date.now().toString(36)}`

/** Prefix keluarga fixture: penanda baris yang boleh dihapus helper E2E. */
const PREFIX_FIXTURE = 'e2e-safari-'

function hostDatabaseUrl(url: string | undefined): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname.toLowerCase()
  } catch {
    return null
  }
}

/**
 * Spec E2E boleh menulis DB hanya bila:
 * 1. operator meng opted-in lewat E2E_ALLOW_DB_WRITE=1, dan
 * 2. host DATABASE_URL ada di E2E_DB_HOST_ALLOWLIST (daftar host dipisah koma).
 * Tanpa allowlist -> spec di-skip.
 */
export function dbTersedia(): boolean {
  if (process.env.E2E_ALLOW_DB_WRITE !== '1') return false
  const host = hostDatabaseUrl(process.env.DATABASE_URL)
  if (!host) return false
  const allowlist = (process.env.E2E_DB_HOST_ALLOWLIST ?? '')
    .split(',')
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean)
  return allowlist.includes(host)
}

function pastikanBolehNulis() {
  if (!dbTersedia()) {
    throw new Error(
      'E2E Safari menulis DB: butuh E2E_ALLOW_DB_WRITE=1 dan host DATABASE_URL di E2E_DB_HOST_ALLOWLIST (issue #45).',
    )
  }
}

/** Konteks RLS pengelola (OWNER) agar fixture boleh menulis. */
export async function sebagaiPengelola<T>(fn: () => Promise<T>): Promise<T> {
  return runWithTenantContext(PUSAT, async () => {
    const owner = await prisma.user.findFirst({
      where: { role: { in: ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI'] } },
      select: { id: true },
    })
    if (!owner) throw new Error('Tidak ada akun pengelola di DB')
    return runWithTenantContext({ ...PUSAT, userId: owner.id }, fn)
  })
}

let committeeFixture: { id: string; unitId: string; kodeIndeks: string } | null = null

/** Id panitia fixture (prefix keluarga) — hanya baris ini boleh dihapus helper E2E. */
async function idPanitiaFixture(): Promise<string[]> {
  const rows = await prisma.panitiaSafariDaerah.findMany({
    where: { kodeIndeks: { startsWith: PREFIX_FIXTURE } },
    select: { id: true },
  })
  return rows.map((r) => r.id)
}

/**
 * Committee fixture run ini. Satu unit hanya boleh punya satu committee
 * (unitId unik), jadi pakai unit yang belum dipakai committee lain.
 */
export async function pastikanPanitia() {
  pastikanBolehNulis()
  if (committeeFixture) return committeeFixture
  return sebagaiPengelola(async () => {
    const dipakai = await prisma.panitiaSafariDaerah.findMany({
      where: { deletedAt: null },
      select: { unitId: true },
    })
    const unitIds = dipakai.map((c) => c.unitId).filter((v): v is string => Boolean(v))
    const unit =
      (await prisma.unitOrganisasi.findFirst({ where: { levelCode: 'PP', id: { notIn: unitIds } } })) ??
      (await prisma.unitOrganisasi.findFirst({ where: { id: { notIn: unitIds } }, orderBy: { levelCode: 'asc' } }))
    if (!unit) throw new Error('Tidak ada unit bebas untuk committee fixture; jalankan db:seed dulu')

    const committee = await prisma.panitiaSafariDaerah.create({
      data: {
        kodeIndeks: `${PREFIX_E2E}-PANITIA`,
        nama: `${PREFIX_E2E} Panitia`,
        tingkat: 'PP',
        unitId: unit.id,
      },
    })
    committeeFixture = { id: committee.id, unitId: unit.id, kodeIndeks: committee.kodeIndeks }
    return committeeFixture
  })
}

/**
 * Pastikan user punya baris DelegasiSafari aktif (dibuat bila belum ada).
 * Mengembalikan id delegasi + id panitia.
 */
export async function pastikanDelegasi(userId: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const committee = await pastikanPanitia()
    const existing = await prisma.delegasiSafari.findFirst({ where: { userId, deletedAt: null } })
    if (existing) {
      return { delegasiId: existing.id, panitiaId: committee.id, unitId: committee.unitId }
    }

    const titikMukim = await prisma.titikMukim.create({
      data: {
        unitId: committee.unitId,
        nama: `${PREFIX_E2E} Titik Mukim`,
        alamat: 'Jl. E2E No. 1',
        provinsi: 'Jawa Timur',
        kabupaten: 'Surabaya',
        kecamatan: 'Gubeng',
        desa: 'Gubeng',
      },
    })
    const titikDakwah = await prisma.titikDakwah.create({
      data: {
        unitId: committee.unitId,
        nama: `${PREFIX_E2E} Titik Dakwah`,
        alamat: 'Jl. E2E No. 2',
        provinsi: 'Jawa Timur',
        kabupaten: 'Surabaya',
        kecamatan: 'Gubeng',
        desa: 'Gubeng',
        titikMukimId: titikMukim.id,
      },
    })
    const delegasi = await prisma.delegasiSafari.create({
      data: {
        userId,
        namaLengkap: `${PREFIX_E2E} Delegasi`,
        noHp: '081200000001',
        status: 'AKTIF',
        unitId: committee.unitId,
        panitiaSafariDaerahId: committee.id,
        titikMukimId: titikMukim.id,
        titikDakwahId: titikDakwah.id,
      },
    })
    return { delegasiId: delegasi.id, panitiaId: committee.id, unitId: committee.unitId }
  })
}

/** Hapus jurnal delegasi fixture pada tanggal tertentu (agar spec bisa dijalankan ulang). */
export async function hapusJurnalPada(userId: string, tanggal: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const delegasi = await prisma.delegasiSafari.findFirst({
      where: { userId, deletedAt: null, namaLengkap: { startsWith: PREFIX_FIXTURE } },
      select: { id: true },
    })
    if (!delegasi) return
    await prisma.jurnalHarianSafari.deleteMany({
      where: { delegasiId: delegasi.id, tanggal: new Date(`${tanggal}T00:00:00.000Z`) },
    })
  })
}

/** Hapus laporan jenis I pada periode tertentu, hanya untuk panitia fixture. */
export async function hapusLaporanPeriode(periode: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const committeeIds = await idPanitiaFixture()
    if (committeeIds.length === 0) return
    await prisma.laporanSafariI.deleteMany({
      where: { periode, panitiaSafariDaerahId: { in: committeeIds } },
    })
  })
}

/** Cari user berdasarkan email (id untuk fixture lanjutan). */
export async function cariUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email }, select: { id: true, role: true } })
}

/**
 * Hapus akun sementara berasal dari email fixture (akun delegasi buatan E2E).
 * Session/account ikut cascade; AuditLog.userId menjadi NULL.
 */
export async function hapusAkunSementara(email: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true } })
    if (!user) return
    // FK DelegasiSafari.userId RESTRICT: baris delegasi (+ jurnalnya) harus hilang dulu.
    const delegasi = await prisma.delegasiSafari.findMany({
      where: { userId: user.id },
      select: { id: true },
    })
    const delegasiIds = delegasi.map((d) => d.id)
    if (delegasiIds.length > 0) {
      await prisma.jurnalHarianSafari.deleteMany({ where: { delegasiId: { in: delegasiIds } } })
      await prisma.delegasiSafari.deleteMany({ where: { id: { in: delegasiIds } } })
    }
    await prisma.user.deleteMany({ where: { id: user.id } })
  })
}

let titikFixture: { mukimId: string; dakwahId: string } | null = null

/** Titik mukim/dakwah fixture (prefix e2e-safari-) untuk form delegasi; dihapus di afterAll. */
export async function pastikanTitikFixture() {
  pastikanBolehNulis()
  if (titikFixture) return titikFixture
  return sebagaiPengelola(async () => {
    const mukim = await prisma.titikMukim.create({
      data: { nama: `${PREFIX_E2E} Mukim`, alamat: 'Jl. E2E No. 1', provinsi: 'Jawa Timur', kabupaten: 'Surabaya', kecamatan: 'Gubeng', desa: 'Gubeng' },
    })
    const dakwah = await prisma.titikDakwah.create({
      data: { nama: `${PREFIX_E2E} Dakwah`, alamat: 'Jl. E2E No. 1', provinsi: 'Jawa Timur', kabupaten: 'Surabaya', kecamatan: 'Gubeng', desa: 'Gubeng' },
    })
    titikFixture = { mukimId: mukim.id, dakwahId: dakwah.id }
    return titikFixture
  })
}

/** Hapus titik fixture yang tersisa (mis. test gagal sebelum delegasi dibuat). */
export async function bersihkanTitikFixture() {
  pastikanBolehNulis()
  if (!titikFixture) return
  return sebagaiPengelola(async () => {
    await prisma.titikMukim.deleteMany({ where: { id: titikFixture!.mukimId } })
    await prisma.titikDakwah.deleteMany({ where: { id: titikFixture!.dakwahId } })
  })
}

/** Lepas tautan UserPanitia ke committee fixture (agar spec tautan/lepas bisa dijalankan berulang). */
export async function lepasTautanPengguna(userId: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const committeeIds = await idPanitiaFixture()
    if (committeeIds.length === 0) return
    await prisma.userPanitia.deleteMany({
      where: { userId, panitiaSafariDaerahId: { in: committeeIds } },
    })
  })
}

/**
 * Bersihkan fixture (prefix keluarga): jurnal → laporan → delegasi → titik → panitia.
 * Hanya baris fixture yang dihapus; data lain tidak disentuh.
 */
export async function bersihkanFixtureRun(periodeLaporan?: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const committeeIds = await idPanitiaFixture()
    const delegasi = await prisma.delegasiSafari.findMany({
      where: { namaLengkap: { startsWith: PREFIX_FIXTURE } },
      select: { id: true, titikMukimId: true, titikDakwahId: true },
    })
    const delegasiIds = delegasi.map((d) => d.id)
    if (delegasiIds.length > 0) {
      await prisma.jurnalHarianSafari.deleteMany({ where: { delegasiId: { in: delegasiIds } } })
    }
    if (committeeIds.length > 0) {
      await prisma.laporanSafariI.deleteMany({
        where: {
          panitiaSafariDaerahId: { in: committeeIds },
          ...(periodeLaporan ? { periode: periodeLaporan } : {}),
        },
      })
      await prisma.userPanitia.deleteMany({ where: { panitiaSafariDaerahId: { in: committeeIds } } })
    }
    if (delegasiIds.length > 0) await prisma.delegasiSafari.deleteMany({ where: { id: { in: delegasiIds } } })
    const titikMukimIds = [...new Set(delegasi.map((d) => d.titikMukimId))]
    const titikDakwahIds = [...new Set(delegasi.map((d) => d.titikDakwahId))]
    if (titikMukimIds.length > 0) await prisma.titikMukim.deleteMany({ where: { id: { in: titikMukimIds } } })
    if (titikDakwahIds.length > 0) await prisma.titikDakwah.deleteMany({ where: { id: { in: titikDakwahIds } } })
    if (committeeIds.length > 0) {
      await prisma.panitiaSafariDaerah.deleteMany({
        where: { id: { in: committeeIds }, delegasiSafari: { none: {} } },
      })
    }
  })
}
