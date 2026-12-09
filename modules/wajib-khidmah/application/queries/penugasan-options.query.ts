import { prisma } from '@/lib/prisma'

// Pilihan untuk form penempatan guru bantu (F2).
export async function listPenugasanOptions() {
  const [guruBantu, lembaga, pengawas, penanggung] = await Promise.all([
    prisma.guruBantuProfile.findMany({
      where: { user: { deletedAt: null } },
      select: { id: true, user: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.lembaga.findMany({
      where: { status: 'MITRA_AKTIF', kategori: 'EKSTERNAL' },
      select: { id: true, namaLembaga: true },
      orderBy: { namaLembaga: 'asc' },
    }),
    prisma.user.findMany({
      where: { role: { in: ['PW', 'PC'] }, deletedAt: null },
      select: { id: true, name: true, role: true },
      orderBy: { name: 'asc' },
    }),
    prisma.user.findMany({
      where: { role: { in: ['OWNER', 'TIM_WAJIB_KHIDMAH'] }, deletedAt: null },
      select: { id: true, name: true, role: true },
      orderBy: { name: 'asc' },
    }),
  ])
  return { guruBantu, lembaga, pengawas, penanggung }
}
