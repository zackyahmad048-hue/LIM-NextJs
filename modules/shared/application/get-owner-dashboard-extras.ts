// modules/shared/application/get-owner-dashboard-extras.ts
// Angka program yang hanya dipakai konsol Owner. KPI bersama tidak menghitung
// peserta/pengajar, jadi diambil terpisah agar dashboard role lain tidak berubah.
import { prisma } from '@/lib/prisma'

export interface OwnerDashboardExtras {
  pesertaWajibKhidmah: number
  pengajarPesantren: number
  /** Akun dibuat dalam 7 hari terakhir; akun yang dinonaktifkan (semua waktu). */
  akunBaru7Hari: number
  akunNonaktif: number
  kepengurusan: {
    periodeAktif: string | null
    periodeTahun: string | null
    akunOrganisasi: number
    unit: number
  }
}

export async function getOwnerDashboardExtras(): Promise<OwnerDashboardExtras> {
  const tujuhHariLalu = new Date(Date.now() - 7 * 86_400_000)
  // Satu transaksi agar tidak membuka banyak koneksi serentak ke Neon.
  const [pesertaWajibKhidmah, pengajarPesantren, periode, akunOrganisasi, unit, akunBaru7Hari, akunNonaktif] =
    await prisma.$transaction(async (tx) =>
      Promise.all([
        tx.guruBantuProfile.count(),
        tx.penugasanPesantren.count(),
        tx.periodeKhidmat.findFirst({
          where: { isActive: true },
          select: { namaPeriode: true, tahunMulai: true, tahunSelesai: true },
        }),
        tx.organizationalAccount.count(),
        tx.unitOrganisasi.count(),
        tx.user.count({ where: { createdAt: { gte: tujuhHariLalu } } }),
        tx.user.count({ where: { nonaktifAt: { not: null }, deletedAt: null } }),
      ]),
    )
  return {
    pesertaWajibKhidmah,
    pengajarPesantren,
    akunBaru7Hari,
    akunNonaktif,
    kepengurusan: {
      periodeAktif: periode?.namaPeriode ?? null,
      periodeTahun: periode ? `${periode.tahunMulai}–${periode.tahunSelesai}` : null,
      akunOrganisasi,
      unit,
    },
  }
}
