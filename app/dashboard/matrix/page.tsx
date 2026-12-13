import { redirect } from 'next/navigation'
import { PageHeader } from '@/components/layout/page-header'
import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getSession } from '@/lib/auth'
import { formatRoleLabel } from '@/components/layout/nav-config'
import {
  cmsMatrix,
  dakwahMatrix,
  daerahBinaanMatrix,
  falakMatrix,
  getKepengurusanActionsForRole,
  getLetterScopeForRole,
  getModuleScopeForRole,
  getPenggunaActionsForRole,
  letterMatrix,
  pesantrenMatrix,
  publicMatrix,
  safariMatrix,
  wajibKhidmahMatrix,
} from '@/modules/authorization/domain/matrix'
import type { ModuleMatrix, PermissionAction, Scope } from '@/modules/authorization/domain/permissions'
import type { Role } from '@/generated/client'

// Halaman Matrix Hak Akses mengikuti pola referensi ReUI solution-users-3
// (Roles and permissions matrix): strip ringkasan izin per role, tab per
// kelompok domain dengan hitungan sumber daya, dan tabel matrix berswitch.
// Switch bersifat tampil-saja (disabled) karena matriks adalah kode
// (modules/authorization/domain/matrix.ts) yang diubah lewat PR, bukan data
// yang dapat diedit dari halaman ini.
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
  modul: string
  roles: Role[]
  scope: Scope
  actions: PermissionAction[]
}

function barisDariMatrix(matrix: ModuleMatrix, modul: string): BarisMatrix[] {
  return Object.entries(matrix).map(([sumber, izin]) => ({ sumber, modul, roles: izin.roles, scope: izin.scope, actions: izin.actions }))
}

// Kepengurusan dan Pengguna tidak punya konstanta ModuleMatrix; barisnya
// diturunkan dari fungsi aksi per role yang menjadi sumber kebenarannya.
function barisDariFungsi(sumber: string, modul: string, aksiUntukRole: (role: Role) => PermissionAction[]): BarisMatrix {
  const roles = SEMUA_ROLE.filter((role) => aksiUntukRole(role).length > 0)
  return { sumber, modul, roles, scope: 'global', actions: roles[0] ? aksiUntukRole(roles[0]) : [] }
}

const BAGIAN: { slug: string; judul: string; baris: BarisMatrix[] }[] = [
  { slug: 'persuratan', judul: 'Persuratan', baris: barisDariMatrix(letterMatrix, 'persuratan') },
  { slug: 'wajib-khidmah', judul: 'Wajib Khidmah', baris: barisDariMatrix(wajibKhidmahMatrix, 'wajib-khidmah') },
  { slug: 'safari', judul: 'Safari Ramadan', baris: barisDariMatrix(safariMatrix, 'safari') },
  { slug: 'pesantren', judul: 'Pesantren Ramadan', baris: barisDariMatrix(pesantrenMatrix, 'pesantren-ramadan') },
  { slug: 'falak', judul: 'Falak', baris: barisDariMatrix(falakMatrix, 'falak') },
  { slug: 'cms', judul: 'CMS', baris: barisDariMatrix(cmsMatrix, 'cms') },
  { slug: 'dakwah', judul: 'Dakwah Digital', baris: barisDariMatrix(dakwahMatrix, 'dakwah-digital') },
  { slug: 'daerah-binaan', judul: 'Daerah Binaan', baris: barisDariMatrix(daerahBinaanMatrix, 'daerah-binaan') },
  { slug: 'kepengurusan', judul: 'Kepengurusan', baris: [barisDariFungsi('kepengurusan:manage', 'kepengurusan', getKepengurusanActionsForRole)] },
  { slug: 'pengguna', judul: 'Pengguna', baris: [barisDariFungsi('pengguna:manage', 'pengguna', getPenggunaActionsForRole)] },
  { slug: 'publik', judul: 'Publik', baris: barisDariMatrix(publicMatrix, 'publik') },
]

const SEMUA_BARIS = BAGIAN.flatMap((bagian) => bagian.baris)
const TOTAL_SEL = SEMUA_BARIS.length * SEMUA_ROLE.length
const izinPerRole = SEMUA_ROLE.map((role) => ({
  role,
  dimiliki: SEMUA_BARIS.filter((baris) => baris.roles.includes(role)).length,
}))
const TOTAL_IZIN_AKTIF = izinPerRole.reduce((total, r) => total + r.dimiliki, 0)

// Cakupan per sel; khusus letters:wilayah yang memang diselesaikan per role.
// Baris wilayah lain dan Kepengurusan juga diselesaikan per role (PC = pc, bukan pw/global statis).
function cakupanSel(baris: BarisMatrix, role: Role): Scope {
  if (baris.sumber === 'letters:wilayah') return getLetterScopeForRole(role) ?? baris.scope
  if (baris.scope === 'pw' || baris.sumber.startsWith('kepengurusan:')) {
    return getModuleScopeForRole(role, baris.modul) ?? baris.scope
  }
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

      <Card className="flex flex-col gap-4 p-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="font-medium">Izin aktif</p>
          <p className="text-sm text-muted-foreground">
            {TOTAL_IZIN_AKTIF} dari {TOTAL_SEL} sel · {SEMUA_ROLE.length} role · {SEMUA_BARIS.length} sumber daya
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {izinPerRole.map(({ role, dimiliki }) => (
            <div key={role} className="w-36 space-y-1">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium">{formatRoleLabel(role)}</span>
                <span className="text-muted-foreground tabular-nums">{dimiliki}/{SEMUA_BARIS.length}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${SEMUA_BARIS.length > 0 ? (dimiliki / SEMUA_BARIS.length) * 100 : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <Tabs defaultValue={BAGIAN[0].slug}>
        <TabsList className="h-auto flex-wrap justify-start group-data-horizontal/tabs:h-auto">
          {BAGIAN.map((bagian) => (
            <TabsTrigger key={bagian.slug} value={bagian.slug}>
              {bagian.judul}
              <span className="ml-1.5 rounded-full bg-background px-1.5 text-[11px] tabular-nums">{bagian.baris.length}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {BAGIAN.map((bagian) => (
          <TabsContent key={bagian.slug} value={bagian.slug} className="mt-4">
            <Card className="overflow-x-auto p-0">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left">
                  <tr>
                    <th className="sticky left-0 z-20 min-w-52 bg-muted p-3">Sumber daya</th>
                    {SEMUA_ROLE.map((role) => (
                      <th key={role} className="min-w-28 p-3 text-center whitespace-nowrap">
                        {formatRoleLabel(role)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bagian.baris.map((baris) => (
                    <tr key={baris.sumber} className="border-t">
                      <td className="sticky left-0 z-10 min-w-52 bg-card p-3">
                        <span className="font-medium">{baris.sumber}</span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {baris.actions.map((aksi) => LABEL_AKSI[aksi]).join(' · ')}
                        </span>
                      </td>
                      {SEMUA_ROLE.map((role) => {
                        const boleh = baris.roles.includes(role)
                        return (
                          <td key={role} className="min-w-28 p-3 text-center">
                            <span className="inline-flex flex-col items-center gap-1">
                              <Switch
                                checked={boleh}
                                disabled
                                aria-label={`${formatRoleLabel(role)} ${boleh ? 'boleh' : 'tidak boleh'} ${baris.sumber}`}
                              />
                              {boleh && <span className="text-[11px] text-muted-foreground">{cakupanSel(baris, role)}</span>}
                            </span>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </TabsContent>
        ))}
        </Tabs>
      </Card>

      <p className="text-sm text-muted-foreground">
        Switch menunjukkan role yang boleh mengakses sumber daya tersebut; tulisan kecil di bawah switch adalah cakupannya (global, pw, pc, lembaga, atau self). Switch nonaktif karena matriks dikelola
        lewat kode.
      </p>
    </div>
  )
}
