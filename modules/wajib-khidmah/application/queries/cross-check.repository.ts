// modules/wajib-khidmah/application/queries/cross-check.repository.ts
import { prisma } from '@/lib/prisma'
import type { LaporanData } from '@/modules/wajib-khidmah/domain/cross-check.rules'

export interface PenugasanScope {
  id: string
  lembaga: {
    provinsi: string | null
    kabupaten: string | null
  }
}

export type LaporanForCrossCheck = LaporanData

export async function getPenugasanWithLembaga(id: string): Promise<PenugasanScope | null> {
  return prisma.penugasan.findUnique({
    where: { id },
    include: { lembaga: { select: { provinsi: true, kabupaten: true } } },
  })
}

export async function getOrganizationalAccountWithUnit(userId: string) {
  return prisma.organizationalAccount.findUnique({
    where: { userId },
    select: { unit: { select: { wilayah: true } } },
  })
}

export async function getLaporanByPenugasanAndRole(
  penugasanId: string,
  rolePelapor: 'GURU_BANTU' | 'LEMBAGA_EKSTERNAL',
  periodeMinggu: number,
  periodeTahun: number
): Promise<LaporanForCrossCheck | null> {
  const row = await prisma.laporanMingguan.findFirst({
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
  return row as LaporanForCrossCheck | null
}