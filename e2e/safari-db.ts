// e2e/safari-db.ts
// Helper DB untuk spec E2E Safari: menyiapkan/membersihkan data uji.
// Hanya untuk database dev/lokal (skip bila DATABASE_URL tidak tersedia).
import { prisma } from '../lib/prisma'
import { runWithTenantContext } from '../lib/tenant-context'

const PUSAT = { scope: 'PUSAT' as const, unitId: null, userId: null }

export function dbTersedia(): boolean {
  return Boolean(process.env.DATABASE_URL)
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
        kodeIndeks: `E2E-${Date.now()}`,
        nama: 'Panitia E2E',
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
  return sebagaiPengelola(async () => {
    const committee = await pastikanPanitia()
    const existing = await prisma.delegasiSafari.findFirst({ where: { userId, deletedAt: null } })
    if (existing) {
      return { delegasiId: existing.id, panitiaId: committee.id, unitId: committee.unitId }
    }

    const titikMukim = await prisma.titikMukim.create({
      data: {
        unitId: committee.unitId,
        nama: `Titik Mukim E2E ${Date.now()}`,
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
        nama: `Titik Dakwah E2E ${Date.now()}`,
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
        namaLengkap: 'Delegasi E2E',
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
  return sebagaiPengelola(async () => {
    await prisma.userPanitia.deleteMany({ where: { userId } })
  })
}
