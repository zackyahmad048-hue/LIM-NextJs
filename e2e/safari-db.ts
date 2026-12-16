// e2e/safari-db.ts
// Helper DB untuk spec E2E Safari: menyiapkan/membersihkan data uji.
// WAJIB: hanya boleh menulis ke branch uji (keputusan Owner issue #45).
// Koneksi production yang tercatat di .env lokal tidak boleh jadi target tulis.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { prisma } from '../lib/prisma'
import { runWithTenantContext } from '../lib/tenant-context'

const PUSAT = { scope: 'PUSAT' as const, unitId: null, userId: null }

/** Prefix unik per run: fixture antar eksekusi tidak saling tabrakan. */
export const PREFIX_E2E = `e2e-safari-${Date.now().toString(36)}`

/** DATABASE_URL yang tercatat di .env lokal (koneksi production dev). */
function databaseUrlDiDotEnv(): string | null {
  try {
    const isi = readFileSync(resolve(process.cwd(), '.env'), 'utf8')
    const baris = isi.split('\n').find((b) => b.trim().startsWith('DATABASE_URL='))
    return baris ? baris.slice('DATABASE_URL='.length).trim().replace(/^["']|["']$/g, '') : null
  } catch {
    return null
  }
}

/**
 * Spec E2E boleh menulis DB hanya bila:
 * 1. operator meng opted-in lewat E2E_ALLOW_DB_WRITE=1, dan
 * 2. DATABASE_URL bukan koneksi production yang ada di .env lokal.
 */
export function dbTersedia(): boolean {
  if (process.env.E2E_ALLOW_DB_WRITE !== '1') return false
  const url = process.env.DATABASE_URL
  if (!url) return false
  return url !== databaseUrlDiDotEnv()
}

function pastikanBolehNulis() {
  if (!dbTersedia()) {
    throw new Error(
      'E2E Safari menulis DB: butuh E2E_ALLOW_DB_WRITE=1 dan DATABASE_URL ke branch uji (issue #45).',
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

/** Pastikan ada satu panitia Safari Daerah (aktif) + unit induknya. */
export async function pastikanPanitia() {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const ada = await prisma.panitiaSafariDaerah.findFirst({
      where: { deletedAt: null },
      include: { unit: true },
    })
    if (ada?.unit) return { id: ada.id, unitId: ada.unit.id, kodeIndeks: ada.kodeIndeks }

    const unit = await prisma.unitOrganisasi.findFirst({ where: { levelCode: 'PP' } })
    if (!unit) throw new Error('Unit PP belum ada; jalankan db:seed dulu')
    const committee = await prisma.panitiaSafariDaerah.create({
      data: {
        kodeIndeks: `${PREFIX_E2E}-PANITIA`,
        nama: `${PREFIX_E2E} Panitia`,
        tingkat: 'PP',
        unitId: unit.id,
      },
    })
    return { id: committee.id, unitId: unit.id, kodeIndeks: committee.kodeIndeks }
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

/** Hapus jurnal delegasi pada tanggal tertentu (agar spec bisa dijalankan ulang). */
export async function hapusJurnalPada(userId: string, tanggal: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const delegasi = await prisma.delegasiSafari.findFirst({ where: { userId }, select: { id: true } })
    if (!delegasi) return
    await prisma.jurnalHarianSafari.deleteMany({
      where: { delegasiId: delegasi.id, tanggal: new Date(`${tanggal}T00:00:00.000Z`) },
    })
  })
}

/** Hapus laporan jenis I pada periode tertentu (agar spec bisa dijalankan ulang). */
export async function hapusLaporanPeriode(periode: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    await prisma.laporanSafariI.deleteMany({ where: { periode } })
  })
}

/** Cari user berdasarkan email (id untuk fixture lanjutan). */
export async function cariUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email }, select: { id: true, role: true } })
}

/** Lepas tautan UserPanitia (agar spec tautan/lepas bisa dijalankan berulang). */
export async function lepasTautanPengguna(userId: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    await prisma.userPanitia.deleteMany({ where: { userId } })
  })
}

/**
 * Bersihkan fixture run ini (prefix unik): jurnal → delegasi → titik → panitia.
 * Dipanggil di afterAll supaya data uji tidak menumpuk di branch uji.
 */
export async function bersihkanFixtureRun(periodeLaporan?: string) {
  pastikanBolehNulis()
  return sebagaiPengelola(async () => {
    const delegasi = await prisma.delegasiSafari.findMany({
      where: { namaLengkap: { startsWith: PREFIX_E2E } },
      select: { id: true, titikMukimId: true, titikDakwahId: true },
    })
    const delegasiIds = delegasi.map((d) => d.id)
    if (delegasiIds.length > 0) {
      await prisma.jurnalHarianSafari.deleteMany({ where: { delegasiId: { in: delegasiIds } } })
      await prisma.delegasiSafari.deleteMany({ where: { id: { in: delegasiIds } } })
    }
    const titikMukimIds = [...new Set(delegasi.map((d) => d.titikMukimId))]
    const titikDakwahIds = [...new Set(delegasi.map((d) => d.titikDakwahId))]
    if (titikMukimIds.length > 0) await prisma.titikMukim.deleteMany({ where: { id: { in: titikMukimIds } } })
    if (titikDakwahIds.length > 0) await prisma.titikDakwah.deleteMany({ where: { id: { in: titikDakwahIds } } })

    if (periodeLaporan) await prisma.laporanSafariI.deleteMany({ where: { periode: periodeLaporan } })
    const panitiaUserId = process.env.E2E_PANITIA_USER_ID
    if (panitiaUserId) await prisma.userPanitia.deleteMany({ where: { userId: panitiaUserId } })
    await prisma.panitiaSafariDaerah.deleteMany({ where: { kodeIndeks: { startsWith: PREFIX_E2E } } })
  })
}
