import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Pengguna' }
import { redirect } from 'next/navigation'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { Badge } from '@/components/ui/badge'
import { FormSection } from '@/components/forms/form-section'
import { getSession, runWithSessionTenant } from '@/lib/auth'
import { formatRoleLabel } from '@/components/layout/nav-config'
import { listUsers } from '@/modules/authentication/application/list-users'
import { listOpsiBuatAkun } from '@/modules/authentication/application/opsi-buat-akun'
import { FormBuatAkun, type OpsiPeran } from '@/modules/authentication/presentation/components/form-buat-akun'
import { KelolaAkunRow } from '@/modules/authentication/presentation/components/kelola-akun-row'
import { auditOrgAccountsAction } from '@/modules/authentication/presentation/actions/audit-org-accounts.action'
import type { LIMSession } from '@/types/auth'
import type { Role } from '@/generated/client'

// Membaca sesi + DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

// Halaman daftar akun berisi email — khusus OWNER (Server Action juga memeriksa ulang).
export default async function PenggunaPage() {
  const session = (await getSession()) as LIMSession | null
  if (!session || session.user.role !== 'OWNER') redirect('/dashboard')

  const users = await runWithSessionTenant(session, () => listUsers())
  const daftarOpsi = await runWithSessionTenant(session, () => listOpsiBuatAkun())
  const opsiPeran: OpsiPeran[] = daftarOpsi.map((p) => ({
    value: p.value,
    label: formatRoleLabel(p.value),
    butuhUnit: p.butuhUnit,
    opsiUnit: p.opsiUnit,
  }))
  const audit = await auditOrgAccountsAction()
  const orphans = audit.data ?? []

  return (
    <div className="space-y-8">
      <PageHeader title="Pengguna" description="Buat akun baru dan lihat akun yang terdaftar." />

      <FormSection className="max-w-2xl" title="Buat Akun" help="Akun baru wajib mengganti sandi saat pertama kali masuk.">
        <FormBuatAkun peran={opsiPeran} />
      </FormSection>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Akun Terdaftar ({users.length})</h2>
        {users.length === 0 ? (
          <EmptyState title="Belum ada akun" />
        ) : (
          <ul className="divide-y rounded-xl border text-sm">
            {users.map((user) => (
              <li key={user.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
                <div className="min-w-0">
                  <p className="truncate font-medium">{user.name || '—'}</p>
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <Badge variant="secondary">{formatRoleLabel(user.role)}</Badge>
                  {user.nonaktifAt && <Badge variant="outline">Nonaktif</Badge>}
                  <span className="text-sm text-muted-foreground">
                    {user.accountType === 'ORGANIZATIONAL' ? 'Organisasi' : 'Personal'}
                  </span>
                  <KelolaAkunRow
                    user={{
                      id: user.id,
                      name: user.name,
                      email: user.email,
                      role: user.role,
                      nonaktifAt: user.nonaktifAt,
                      unitId: user.organizationalAccount?.unitId ?? null,
                    }}
                    opsiPeran={opsiPeran}
                    isSelf={user.id === session.user.id}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Audit: Akun Organisasi Tanpa Unit</h2>
        <p className="text-sm text-muted-foreground">Akun dengan tipe Organisasi yang belum terhubung ke unit. Hanya laporan — unit belum ditebak.</p>
        {orphans.length === 0 ? (
          <EmptyState title="Tidak ada akun organisasi tanpa unit" />
        ) : (
          <ul className="divide-y rounded-xl border text-sm">
            {orphans.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
                <div className="min-w-0">
                  <p className="truncate font-medium">{u.name || '—'}</p>
                  <p className="truncate text-sm text-muted-foreground">{u.email} · {formatRoleLabel(u.role as Role)}</p>
                </div>
                <span className="text-sm text-muted-foreground">{u.createdAt.toLocaleDateString('id-ID')}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
