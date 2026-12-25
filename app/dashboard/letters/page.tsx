import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Persuratan' }
import Link from 'next/link'
import { getSession, runWithSessionTenant, authorizePage } from '@/lib/auth'
import { PageHeader } from '@/components/layout/page-header'
import { LettersTable } from './letters-table'
import { EmptyState } from '@/components/data/states'
import { listLetters } from '@/modules/letter/presentation/queries/list-letters.query'
import type { Role, AccountType } from '@/generated/client'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

export default async function LettersPage() {
  const session = await getSession()
  if (!session) {
    return (
      <div className="space-y-4">
        <PageHeader title="Persuratan" description="Daftar surat" />
        <EmptyState title="Tidak ada akses" description="Silakan login terlebih dahulu." />
      </div>
    )
  }
  const decision = await authorizePage(session, 'persuratan', 'read')
  if (!decision.allowed) {
    return (
      <div className="space-y-4">
        <PageHeader title="Persuratan" description="Daftar surat" />
        <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul persuratan." />
      </div>
    )
  }

  const result = await runWithSessionTenant(session, () => listLetters({}, {
    id: session.user.id,
    role: session.user.role as Role,
    accountType: session.user.accountType as AccountType | undefined,
  }))
  const rows = result.items
  return (
    <div className="space-y-4">
      <PageHeader title="Persuratan" description="Daftar surat" actions={<Link href="/dashboard/letters/new" className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground">Buat Surat</Link>} />
      {rows.length === 0 ? (
        <EmptyState title="Belum ada surat" description="Buat surat pertama Anda." />
      ) : (
        <LettersTable rows={rows.map((l) => ({
          id: l.id,
          nomorSurat: l.nomorSurat ?? '—',
          perihal: l.perihal,
          status: l.status,
          dibuat: new Date(l.createdAt).toLocaleDateString('id-ID'),
        }))} />
      )}
    </div>
  )
}
