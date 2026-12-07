// modules/wajib-khidmah/application/queries/cross-check.repository.ts
import { prisma } from '@/lib/prisma'

export interface PenugasanScope {
  id: string
  lembaga: {
    provinsi: string | null
    kabupaten: string | null
  }
}

export interface LaporanForCrossCheck {
  id: string
  pelaporId: string
  rolePelapor: 'GURU_BANTU' | 'LEMBAGA_EKSTERNAL'
  periodeMinggu: number
  periodeTahun: number
  jumlahHariHadir: number
  jumlahJamaahDilakukan: number
  aktivitasMingguan: string
  statusHonor: 'SUDAH_SESUAI' | 'BELUM' | 'SEBAGIAN' | 'TIDAK_BERLAKU'
}

export async function getPenugasanWithLembaga(id: string): Promise<PenugasanScope | null> {
  return prisma.penugasan.findUnique({
    where: { id },
    include: { lembaga: { select: { provinsi: true, kabupaten: true } } },
  })
}

export async function getOrganizationalAccountWithUnit(userId: string): Promise<{ unit?: { wilayah?: string } } | null> {
  return prisma.organizationalAccount.findUnique({
    where: { userId },
    include: { unit: true },
  })
}

export async function getLaporanByPenugasanAndRole(
  penugasanId: string,
  rolePelapor: 'GURU_BANTU' | 'LEMBAGA_EKSTERNAL',
  periodeMinggu: number,
  periodeTahun: number
): Promise<LaporanForCrossCheck | null> {
  return prisma.laporanMingguan.findFirst({
    where: { penugasanId, rolePelapor, periodeMinggu, periodeTahun },
    select: {
      id: true,
      pelaporId: true,
      rolePelapor: true,
      periodeMinggu: true,
      periodeTahun: true,
      jumlahHariHadir: true,
      jumlahJamaahDilakukan: true,
      aktivitasMingguan: true,
      statusHonor: true,
    },
  })
}