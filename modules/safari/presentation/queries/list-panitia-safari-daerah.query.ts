// modules/safari/presentation/queries/list-panitia-safari-daerah.query.ts
import { PrismaPanitiaSafariDaerahRepository } from '@/modules/safari/infrastructure/prisma-panitia-safari-daerah.repository'
import { listUnits } from '@/modules/kepengurusan/presentation/queries/list-unit.query'
import type { PanitiaSafariDaerahRecord } from '@/modules/safari/domain/panitia-safari-daerah.repository'

export type PanitiaStatusFilter = 'aktif' | 'nonaktif' | 'semua'

export interface PanitiaListFilter {
  q?: string
  tingkat?: string
  status?: PanitiaStatusFilter
}

export interface PanitiaListRow extends PanitiaSafariDaerahRecord {
  unitName: string
  status: 'aktif' | 'nonaktif'
}

interface UnitNode {
  id: string
  parentId: string | null
}

/** Unit milik aktor + semua keturunannya (untuk visibilitas baca pengurus). */
export function visibleUnitIds(units: UnitNode[], actorUnitId: string | null): Set<string> {
  const visible = new Set<string>()
  if (!actorUnitId) return visible
  const childrenByParent = new Map<string, string[]>()
  for (const u of units) {
    if (u.parentId) {
      const siblings = childrenByParent.get(u.parentId) ?? []
      siblings.push(u.id)
      childrenByParent.set(u.parentId, siblings)
    }
  }
  const queue = [actorUnitId]
  while (queue.length > 0) {
    const current = queue.shift()!
    if (visible.has(current)) continue
    visible.add(current)
    queue.push(...(childrenByParent.get(current) ?? []))
  }
  return visible
}

export function filterPanitiaRows(rows: PanitiaListRow[], filter: PanitiaListFilter): PanitiaListRow[] {
  const q = filter.q?.trim().toLowerCase()
  return rows.filter((r) => {
    if (q && !r.kodeIndeks.toLowerCase().includes(q) && !r.nama.toLowerCase().includes(q)) return false
    if (filter.tingkat && r.tingkat !== filter.tingkat) return false
    if (filter.status === 'aktif' && r.deletedAt) return false
    if (filter.status === 'nonaktif' && !r.deletedAt) return false
    return true
  })
}

const repo = new PrismaPanitiaSafariDaerahRepository()

export async function listPanitiaSafariDaerah(
  actor: { userId: string; isPanitiaManager: boolean },
  filter: PanitiaListFilter = {},
): Promise<PanitiaListRow[]> {
  const [allRows, units] = await Promise.all([repo.findManyAll(), listUnits()])
  const unitById = new Map(units.map((u) => [u.id, u]))

  let visibleRows = allRows
  if (!actor.isPanitiaManager) {
    const [actorUnitId] = await repo.findUnitIdsByUserId(actor.userId)
    const visible = visibleUnitIds(units, actorUnitId ?? null)
    visibleRows = allRows.filter((r) => r.unitId !== null && visible.has(r.unitId))
  }

  const enriched: PanitiaListRow[] = visibleRows.map((r) => ({
    ...r,
    unitName: (r.unitId ? unitById.get(r.unitId) : undefined)
      ? `${unitById.get(r.unitId!)!.namaUnit} (${unitById.get(r.unitId!)!.levelCode})`
      : '—',
    status: r.deletedAt ? ('nonaktif' as const) : ('aktif' as const),
  }))

  return filterPanitiaRows(enriched, filter)
}
