// modules/shared/application/get-owner-dashboard-extras.ts
// Angka program yang hanya dipakai konsol Owner. KPI bersama tidak menghitung
// peserta/pengajar, jadi diambil terpisah agar dashboard role lain tidak berubah.
import { prisma } from '@/lib/prisma'

export interface OwnerDashboardExtras {
  pesertaWajibKhidmah: number
  pengajarPesantren: number
  kepengurusan: {
    periodeAktif: string | null
    periodeTahun: string | null
    pengurusAktif: number
    unit: number
    jabatan: number
  }
}

export async function getOwnerDashboardExtras(): Promise<OwnerDashboardExtras> {
  // Satu transaksi agar tidak membuka 6 koneksi serentak ke Neon.
  const [pesertaWajibKhidmah, pengajarPesantren, periode, pengurusAktif, unit, jabatan] =
    await prisma.$transaction(async (tx) =>
      Promise.all([
        tx.guruBantuProfile.count(),
        tx.penugasanPesantren.count(),
        tx.periodeKhidmat.findFirst({
          where: { isActive: true },
          select: { namaPeriode: true, tahunMulai: true, tahunSelesai: true },
        }),
        tx.penugasanStruktural.count({ where: { isActive: true } }),
        tx.unitOrganisasi.count(),
        tx.jabatan.count(),
      ]),
    )
  return {
    pesertaWajibKhidmah,
    pengajarPesantren,
    kepengurusan: {
      periodeAktif: periode?.namaPeriode ?? null,
      periodeTahun: periode ? `${periode.tahunMulai}–${periode.tahunSelesai}` : null,
      pengurusAktif,
      unit,
      jabatan,
    },
  }
}
