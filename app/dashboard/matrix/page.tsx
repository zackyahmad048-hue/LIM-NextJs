import { redirect } from 'next/navigation'
import { PageHeader } from '@/components/layout/page-header'
import { getSession } from '@/lib/auth'
import { formatRoleLabel } from '@/components/layout/nav-config'
import {
  cmsMatrix,
  dakwahMatrix,
  daerahBinaanMatrix,
  falakMatrix,
  getModuleActionsForRole,
  letterMatrix,
  pesantrenMatrix,
  publicMatrix,
  safariMatrix,
  wajibKhidmahMatrix,
} from '@/modules/authorization/domain/matrix'
import type { ModuleMatrix, PermissionAction } from '@/modules/authorization/domain/permissions'
import type { Role } from '@/generated/client'

// Halaman Matrix Hak Akses: keadaan matriks izin yang berlaku, dibaca dari
// modules/authorization/domain/matrix.ts (sumber kebenaran). Perubahan matriks
// dilakukan lewat kode dan dirilis melalui PR, bukan dari halaman ini.
const LABEL_AKSI: Record<PermissionAction, string> = {
  read: 'Baca',
  create: 'Buat',
  update: 'Ubah',
  delete: 'Hapus',
  review: 'Tinjau',
  approve: 'Setujui',
  send: 'Kirim',
}

const BAGIAN: { judul: string; matrix: ModuleMatrix }[] = [
  { judul: 'Persuratan', matrix: letterMatrix },
  { judul: 'Wajib Khidmah', matrix: wajibKhidmahMatrix },
  { judul: 'Safari Ramadan', matrix: safariMatrix },
  { judul: 'Pesantren Ramadan', matrix: pesantrenMatrix },
  { judul: 'Falak', matrix: falakMatrix },
  { judul: 'CMS', matrix: cmsMatrix },
  { judul: 'Dakwah Digital', matrix: dakwahMatrix },
  { judul: 'Daerah Binaan', matrix: daerahBinaanMatrix },
  { judul: 'Publik', matrix: publicMatrix },
]

const SEMUA_ROLE: Role[] = [
  'OWNER', 'ADMIN_SEKRETARIAT', 'TIM_WAJIB_KHIDMAH', 'CONTENT_MANAGER',
  'ADMIN_BIDANG_SAFARI', 'ADMIN_BIDANG_PESANTREN_RAMADAN',
  'PW', 'PC', 'PAC',
  'PANITIA_SAFARI_DAERAH', 'DELEGASI_SAFARI_DAERAH', 'PENGAJAR_PESANTREN_RAMADAN',
  'GURU_BANTU', 'LEMBAGA_EKSTERNAL', 'PONDOK_INTERNAL',
]

const LABEL_MODUL: Record<string, string> = {
  'persuratan': 'Persuratan',
  'wajib-khidmah': 'Wajib Khidmah',
  'safari': 'Safari Ramadan',
  'pesantren-ramadan': 'Pesantren Ramadan',
  'falak': 'Falak',
  'cms': 'CMS',
  'dakwah-digital': 'Dakwah Digital',
  'daerah-binaan': 'Daerah Binaan',
  'kepengurusan': 'Kepengurusan',
  'pengguna': 'Pengguna',
}

function TabelMatrix({ judul, matrix }: { judul: string; matrix: ModuleMatrix }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-medium">{judul}</h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr><th className="p-3">Sumber daya</th><th className="p-3">Role</th><th className="p-3">Cakupan</th><th className="p-3">Aksi</th></tr>
          </thead>
          <tbody>
            {Object.entries(matrix).map(([sumber, izin]) => (
              <tr key={sumber} className="border-t">
                <td className="p-3 font-medium">{sumber}</td>
                <td className="p-3">{izin.roles.length > 0 ? izin.roles.map(formatRoleLabel).join(', ') : '—'}</td>
                <td className="p-3">{izin.scope}</td>
                <td className="p-3">{izin.actions.map((aksi) => LABEL_AKSI[aksi]).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

// Halaman ini memuat matriks izin keamanan — khusus OWNER (halaman Pengguna juga khusus Owner).
export default async function MatrixPage() {
  const session = await getSession()
  if (!session || session.user.role !== 'OWNER') redirect('/dashboard')

  return (
    <div className="space-y-8">
      <PageHeader
        title="Matrix Hak Akses"
        description="Keadaan matriks izin yang berlaku untuk seluruh dashboard. Perubahan matriks dilakukan lewat kode (modules/authorization/domain/matrix.ts) dan dirilis melalui PR."
      />

      {BAGIAN.map((bagian) => (
        <TabelMatrix key={bagian.judul} judul={bagian.judul} matrix={bagian.matrix} />
      ))}

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Akses modul per role</h2>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr><th className="p-3">Role</th><th className="p-3">Modul dan aksi yang dimiliki</th></tr>
            </thead>
            <tbody>
              {SEMUA_ROLE.map((role) => {
                const modul = Object.keys(LABEL_MODUL)
                  .map((kunci) => {
                    const aksi = getModuleActionsForRole(role, kunci)
                    return aksi.length > 0 ? `${LABEL_MODUL[kunci]} (${aksi.map((a) => LABEL_AKSI[a]).join(', ')})` : null
                  })
                  .filter((baris): baris is string => baris !== null)
                return (
                  <tr key={role} className="border-t">
                    <td className="p-3 font-medium whitespace-nowrap">{formatRoleLabel(role)}</td>
                    <td className="p-3">{modul.length > 0 ? modul.join('; ') : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
