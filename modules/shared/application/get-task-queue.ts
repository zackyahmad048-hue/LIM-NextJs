// modules/shared/application/get-task-queue.ts
import { prisma } from '@/lib/prisma'
import type { TaskQueueData, TaskRow, TaskModule } from '@/modules/shared/domain/task-queue.types'
import { SAFARI_ROLE_ALLOWLIST, type DashboardActor } from './shared-types'
import { getTenantContext } from '@/lib/tenant-context'
import { tenantUnitIdFilter } from '@/lib/tenant-query-helpers'

// Build task row for letter
async function buildLetterTaskRows(): Promise<TaskRow[]> {
  // Letters needing review (status REVIEW) or awaiting send (status APPROVED)
  // Scoping via tenant context (RLS via unitId)
  const tenantContext = getTenantContext()
  const rows = await prisma.letter.findMany({
    where: {
      deletedAt: null,
      OR: [
        { status: 'REVIEW' },
        { status: 'APPROVED' },
      ],
      // Explicit unitId filter when actor has one (not OWNER/Central roles)
      ...tenantUnitIdFilter(tenantContext),
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
    select: {
      id: true,
      perihal: true,
      status: true,
      createdAt: true,
    },
  })
  return rows.map((l) => ({
    id: l.id,
    module: 'letters' as TaskModule,
    summary: l.perihal,
    status: l.status,
    link: `/dashboard/letters/${l.id}`,
  }))
}

// Build task row for wajib-khidmah evaluasi
async function buildWkEvaluasiTaskRows(): Promise<TaskRow[]> {
  // Evaluasi kasus with MENUNGGU_PUSAT status
  // Scoping via tenant context (RLS via unitId)
  const tenantContext = getTenantContext()
  const rows = await prisma.evaluasiKasus.findMany({
    where: {
      statusMediasi: 'MENUNGGU_PUSAT',
      // Explicit unitId filter when actor has one
      ...tenantUnitIdFilter(tenantContext),
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
    select: {
      id: true,
      judulMasalah: true,
      tingkatKeparahan: true,
      createdAt: true,
    },
  })
  return rows.map((e) => ({
    id: e.id,
    module: 'wajib-khidmah' as TaskModule,
    summary: e.judulMasalah,
    status: `Evaluasi ${e.tingkatKeparahan}`,
    link: '/dashboard/wajib-khidmah/evaluasi',
  }))
}

// Build task row for dakwah konten pending review
async function buildDakwahTaskRows(): Promise<TaskRow[]> {
  // Dakwah konten with PENDING_REVIEW status
  // Scoping via tenant context (RLS via unitId)
  const tenantContext = getTenantContext()
  const rows = await prisma.kontenDakwah.findMany({
    where: {
      status: 'PENDING_REVIEW',
      // Explicit unitId filter when actor has one
      ...tenantUnitIdFilter(tenantContext),
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
    select: {
      id: true,
      judul: true,
      jenisKonten: true,
      createdAt: true,
    },
  })
  return rows.map((k) => ({
    id: k.id,
    module: 'dakwah-digital' as TaskModule,
    summary: k.judul,
    status: `Pending Review (${k.jenisKonten})`,
    link: '/dashboard/dakwah/konten',
  }))
}

// Build task row for safari jurnal pending approval
// Only returns rows for roles in the Safari allowlist with explicit unitId filter
async function buildSafariTaskRows(actor: DashboardActor): Promise<TaskRow[]> {
  // Filter for Safari allowlist roles only
  if (!SAFARI_ROLE_ALLOWLIST.has(actor.role)) {
    return []
  }

  const tenantContext = getTenantContext()
  const rows = await prisma.approvalJurnal.findMany({
    where: {
      isApproved: false,
      // Explicit unitId filter via nested relation (delegasi.unitId)
      ...(tenantContext?.unitId
        ? {
            delegasi: {
              unitId: tenantContext.unitId,
            },
          }
        : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
    select: {
      id: true,
      delegasiId: true,
      createdAt: true,
    },
  })
  return rows.map((a) => ({
    id: a.id,
    module: 'safari' as TaskModule,
    summary: `Jurnal delegasi: ${a.delegasiId}`,
    status: 'Pending Approval',
    link: '/dashboard/safari/jurnal',
  }))
}

// Aggregate task queue from all modules
// Actor provides the scope for cross-organization safety via tenant context
// Each module returns rows sorted by createdAt descending, limited to 10 each
// Combined rows are concatenated and sliced to top 20 (no global sort to preserve module priority)
export async function getTaskQueueData(actor: DashboardActor): Promise<TaskQueueData> {
  const [letterRows, wkRows, safariRows, dakwahRows] = await Promise.all([
    buildLetterTaskRows(),
    buildWkEvaluasiTaskRows(),
    buildSafariTaskRows(actor),
    buildDakwahTaskRows(),
  ])

  const combined = [...letterRows, ...wkRows, ...dakwahRows, ...safariRows]

  return { rows: combined.slice(0, 20) }
}