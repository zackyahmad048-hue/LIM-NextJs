import { Fragment } from 'react'
import { redirect } from 'next/navigation'
import { Check, Minus } from 'lucide-react'
import { PageHeader } from '@/components/layout/page-header'
import { Card } from '@/components/ui/card'
import { getSession } from '@/lib/auth'
import { formatRoleLabel } from '@/components/layout/nav-config'
import {
  cmsMatrix,
  dakwahMatrix,
  daerahBinaanMatrix,
  falakMatrix,
  getKepengurusanActionsForRole,
  getLetterScopeForRole,
  getPenggunaActionsForRole,
  letterMatrix,
  pesantrenMatrix,
  publicMatrix,
  safariMatrix,
  wajibKhidmahMatrix,
} from '@/modules/authorization/domain/matrix'
import type { ModuleMatrix, PermissionAction, Scope } from '@/modules/authorization/domain/permissions'
import type { Role } from '@/generated/client'

// Halaman Matrix Hak Akses: matriks izin yang berlaku dalam satu tabel lebar
// (sumber daya x role) mengikuti pola DataGrid ReUI untuk grid lebar — kolom
// sumber daya sticky saat digulir horizontal. Datanya dibaca dari
// modules/authorization/domain/matrix.ts (sumber kebenaran); perubahan
// matriks dilakukan lewat kode dan dirilis melalui PR, bukan dari halaman ini.
const LABEL_AKSI: Record<PermissionAction, string> = {
  read: 'Baca',
  create: 'Buat',
  update: 'Ubah',
  delete: 'Hapus',
  review: 'Tinjau',
  approve: 'Setujui',
  send: 'Kirim',
}

const SEMUA_ROLE: Role[] = [
  'OWNER', 'ADMIN_SEKRETARIAT', 'TIM_WAJIB_KHIDMAH', 'CONTENT_MANAGER',
  'ADMIN_BIDANG_SAFARI', 'ADMIN_BIDANG_PESANTREN_RAMADAN',
  'PW', 'PC', 'PAC',
  'PANITIA_SAFARI_DAERAH', 'DELEGASI_SAFARI_DAERAH', 'PENGAJAR_PESANTREN_RAMADAN',
  'GURU_BANTU', 'LEMBAGA_EKSTERNAL', 'PONDOK_INTERNAL',
]

type BarisMatrix = {
  sumber: string
  roles: Role[]
  scope: Scope
  actions: PermissionAction[]
}

function barisDariMatrix(matrix: ModuleMatrix): BarisMatrix[] {
  return Object.entries(matrix).map(([sumber, izin]) => ({ sumber, roles: izin.roles, scope: izin.scope, actions: izin.actions }))
}

// Kepengurusan dan Pengguna tidak punya konstanta ModuleMatrix; barisnya
// diturunkan dari fungsi aksi per role yang menjadi sumber kebenarannya.
function barisDariFungsi(sumber: string, aksiUntukRole: (role: Role) => PermissionAction[]): BarisMatrix {
  const roles = SEMUA_ROLE.filter((role) => aksiUntukRole(role).length > 0)
  return { sumber, roles, scope: 'global', actions: roles[0] ? aksiUntukRole(roles[0]) : [] }
}

const BAGIAN: { judul: string; baris: BarisMatrix[] }[] = [
  { judul: 'Persuratan', baris: barisDariMatrix(letterMatrix) },
  { judul: 'Wajib Khidmah', baris: barisDariMatrix(wajibKhidmahMatrix) },
  { judul: 'Safari Ramadan', baris: barisDariMatrix(safariMatrix) },
  { judul: 'Pesantren Ramadan', baris: barisDariMatrix(pesantrenMatrix) },
  { judul: 'Falak', baris: barisDariMatrix(falakMatrix) },
  { judul: 'CMS', baris: barisDariMatrix(cmsMatrix) },
  { judul: 'Dakwah Digital', baris: barisDariMatrix(dakwahMatrix) },
  { judul: 'Daerah Binaan', baris: barisDariMatrix(daerahBinaanMatrix) },
  { judul: 'Kepengurusan', baris: [barisDariFungsi('kepengurusan:manage', getKepengurusanActionsForRole)] },
  { judul: 'Pengguna', baris: [barisDariFungsi('pengguna:manage', getPenggunaActionsForRole)] },
  { judul: 'Publik', baris: barisDariMatrix(publicMatrix) },
]

// Cakupan per sel; khusus letters:wilayah yang memang diselesaikan per role.
function cakupanSel(baris: BarisMatrix, role: Role): Scope {
  if (baris.sumber === 'letters:wilayah') return getLetterScopeForRole(role) ?? baris.scope
  return baris.scope
}

// Membaca sesi tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

// Halaman ini memuat matriks izin keamanan — khusus OWNER (halaman Pengguna juga khusus Owner).
export default async function MatrixPage() {
  const session = await getSession()
  if (!session || session.user.role !== 'OWNER') redirect('/dashboard')

  return (
    <div className="space-y-6">
      <PageHeader
        title="Matrix Hak Akses"
        description="Keadaan matriks izin yang berlaku untuk seluruh dashboard. Perubahan matriks dilakukan lewat kode (modules/authorization/domain/matrix.ts) dan dirilis melalui PR."
      />

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="sticky left-0 z-20 min-w-44 bg-muted p-3">Sumber daya</th>
              {SEMUA_ROLE.map((role) => (
                <th key={role} className="min-w-28 p-3 text-center whitespace-nowrap">
                  {formatRoleLabel(role)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BAGIAN.map((bagian) => (
              <Fragment key={bagian.judul}>
                <tr className="border-t bg-muted/50">
                  <td colSpan={SEMUA_ROLE.length + 1} className="p-3 font-medium">
                    {bagian.judul}
                  </td>
                </tr>
                {bagian.baris.map((baris) => (
                  <tr key={baris.sumber} className="border-t">
                    <td className="sticky left-0 z-10 min-w-44 bg-card p-3 font-medium">{baris.sumber}</td>
                    {SEMUA_ROLE.map((role) => {
                      const boleh = baris.roles.includes(role)
                      return (
                        <td key={role} className="min-w-28 p-3 text-center">
                          {boleh ? (
                            <span className="inline-flex flex-col items-center gap-0.5">
                              <Check className="size-4 text-success" aria-hidden="true" />
                              <span className="text-[11px] text-muted-foreground">{cakupanSel(baris, role)}</span>
                              <span className="sr-only">Boleh: {baris.actions.map((aksi) => LABEL_AKSI[aksi]).join(', ')}</span>
                            </span>
                          ) : (
                            <Minus className="inline size-4 text-muted-foreground/50" aria-hidden="true" />
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </Card>

      <p className="text-sm text-muted-foreground">
        Tanda centang menunjukkan role yang boleh mengakses sumber daya tersebut; tulisan kecil di bawahnya adalah cakupannya (global, pw, pc, lembaga, atau self). Aksi tiap sumber daya terbaca di
        layar-pendengar dan tercatat pada matriks domainnya.
      </p>
    </div>
  )
}
