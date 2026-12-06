import { prisma } from '@/lib/prisma'

export async function listAllJurnal() {
  return prisma.jurnalHarianSafari.findMany({ orderBy: { tanggal: 'desc' }, take: 100 })
}

export async function listAllApproval() {
  return prisma.approvalJurnal.findMany({ orderBy: { createdAt: 'desc' }, take: 100 })
}

// Task queue: pending approval jurnal scoped by tenant context (RLS via unitId)
// Returns basic info for the task queue panel; detail page is /dashboard/safari/jurnal
export async function listPendingApprovalJurnal(limit = 20) {
  return prisma.approvalJurnal.findMany({
    where: { isApproved: false },
    orderBy: { createdAt: 'desc' },
    take: limit,
    select: {
      id: true,
      delegasiId: true,
      createdAt: true,
      delegasi: {
        select: {
          namaLengkap: true,
          asalPondok: true,
        },
      },
    },
  })
}
