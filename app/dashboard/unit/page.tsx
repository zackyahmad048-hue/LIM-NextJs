import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Unit Organisasi' }
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { withModuleGuard, getSession } from '@/lib/auth'
import { isOwner } from '@/modules/authorization/domain/permissions'
import { listUnit } from '@/modules/kepengurusan/application/unit'
import { PrismaUnitRepository } from '@/modules/kepengurusan/infrastructure/prisma-unit.repository'
import { UnitForm } from '@/modules/kepengurusan/presentation/components/unit-form'
import { deleteUnitAction } from '@/modules/kepengurusan/presentation/actions/delete-unit.action'
import { ConfirmActionForm } from '@/components/forms/confirm-action-form'
import type { TingkatUnit } from '@/modules/kepengurusan/domain/unit-hierarchy.rules'

export const instant = false

const repo = new PrismaUnitRepository()

export default async function UnitPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>
}) {
  const { edit } = await searchParams
  const session = await getSession()
  const ownerOnly = session ? isOwner(session.user.role) : false

  const rows = await withModuleGuard('kepengurusan', 'read', () => listUnit(repo))
  if (rows === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul kepengurusan." />

  const unitOptions = rows.map((u) => ({
    id: u.id,
    namaUnit: u.namaUnit,
    levelCode: u.levelCode,
    tingkat: (u.tingkat ?? null) as TingkatUnit | null,
  }))
  const byId = new Map(rows.map((u) => [u.id, u]))
  const editing = edit ? rows.find((u) => u.id === edit) : undefined

  return (
    <div className="space-y-8">
      <PageHeader title="Unit Organisasi" />

      {ownerOnly && (
        <section className="max-w-2xl space-y-3">
          {editing ? (
            <>
              <div className="flex items-center justify-between">
                <h2 className="font-medium">Ubah Unit: {editing.namaUnit}</h2>
                <Link href="/dashboard/unit" className="text-sm text-primary-text hover:underline">Batal</Link>
              </div>
              <UnitForm
                units={unitOptions}
                initial={{
                  id: editing.id,
                  namaUnit: editing.namaUnit,
                  levelCode: editing.levelCode,
                  tingkat: (editing.tingkat ?? 'PW') as TingkatUnit,
                  wilayah: editing.wilayah,
                  deskripsi: editing.deskripsi,
                  parentId: editing.parentId,
                }}
              />
            </>
          ) : (
            <>
              <h2 className="font-medium">Buat Unit</h2>
              <UnitForm units={unitOptions} />
            </>
          )}
        </section>
      )}

      <section className="space-y-3">
        <h2 className="font-medium">Daftar Unit ({rows.length})</h2>
        {rows.length === 0 ? (
          <EmptyState title="Belum ada unit" />
        ) : (
          <div className="rounded-lg border divide-y text-sm">
            {rows.map((u) => {
              const parent = u.parentId ? byId.get(u.parentId) : undefined
              return (
                <div key={u.id} className="flex flex-wrap items-center justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <p className="font-medium">{u.namaUnit}</p>
                    <p className="text-sm text-muted-foreground">
                      kode: {u.levelCode} · tingkat: {u.tingkat ?? '—'}
                      {u.wilayah ? ` · ${u.wilayah}` : ''}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      induk: {parent ? `${parent.namaUnit} (${parent.levelCode})` : '—'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {ownerOnly && (
                      <Link
                        href={`/dashboard/unit?edit=${u.id}`}
                        className="rounded-md px-2 py-1 text-sm text-primary-text hover:bg-muted"
                      >
                        Ubah
                      </Link>
                    )}
                    {ownerOnly && (
                      <ConfirmActionForm
                        action={deleteUnitAction}
                        label="Hapus"
                        confirmMessage="Hapus unit ini?"
                        buttonClassName="rounded-md border border-transparent bg-transparent px-2 py-1 text-sm text-destructive hover:bg-muted disabled:opacity-50"
                        fields={{ id: u.id }}
                      />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
