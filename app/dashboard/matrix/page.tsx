import { redirect } from 'next/navigation'
import { PageHeader } from '@/components/layout/page-header'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getSession } from '@/lib/auth'
import { muatSemuaPengaturan } from '@/modules/authorization/application/matrix-pengaturan'
import { simpanFlowAction, simpanMatrixAction } from '@/modules/authorization/presentation/actions/matrix-pengaturan.action'
import { FLOW_KATALOG } from '@/modules/authorization/domain/pengaturan.schema'
import { formatRoleLabel } from '@/components/layout/nav-config'
import {
  cmsMatrix,
  dakwahMatrix,
  daerahBinaanMatrix,
  falakMatrix,
  getKepengurusanActionsForRole,
  getLetterScopeForRole,
  getModuleActionsForRole,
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

const AKSI_URUTAN: PermissionAction[] = ['read', 'create', 'update', 'delete', 'review', 'approve', 'send']

const CAKUPAN_PILIHAN: { value: Scope; label: string }[] = [
  { value: 'global', label: 'Global' },
  { value: 'pw', label: 'PW' },
  { value: 'pc', label: 'PC' },
  { value: 'lembaga', label: 'Lembaga' },
  { value: 'self', label: 'Sendiri' },
]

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

const BAGIAN: { slug: string; judul: string; modul: string | null; baris: BarisMatrix[] }[] = [
  { slug: 'persuratan', judul: 'Persuratan', modul: 'persuratan', baris: barisDariMatrix(letterMatrix, 'persuratan') },
  { slug: 'wajib-khidmah', judul: 'Wajib Khidmah', modul: 'wajib-khidmah', baris: barisDariMatrix(wajibKhidmahMatrix, 'wajib-khidmah') },
  { slug: 'safari', judul: 'Safari Ramadan', modul: 'safari', baris: barisDariMatrix(safariMatrix, 'safari') },
  { slug: 'pesantren', judul: 'Pesantren Ramadan', modul: 'pesantren-ramadan', baris: barisDariMatrix(pesantrenMatrix, 'pesantren-ramadan') },
  { slug: 'falak', judul: 'Falak', modul: 'falak', baris: barisDariMatrix(falakMatrix, 'falak') },
  { slug: 'cms', judul: 'CMS', modul: 'cms', baris: barisDariMatrix(cmsMatrix, 'cms') },
  { slug: 'dakwah', judul: 'Dakwah Digital', modul: 'dakwah-digital', baris: barisDariMatrix(dakwahMatrix, 'dakwah-digital') },
  { slug: 'daerah-binaan', judul: 'Daerah Binaan', modul: 'daerah-binaan', baris: barisDariMatrix(daerahBinaanMatrix, 'daerah-binaan') },
  { slug: 'kepengurusan', judul: 'Kepengurusan', modul: 'kepengurusan', baris: [barisDariFungsi('kepengurusan:manage', 'kepengurusan', getKepengurusanActionsForRole)] },
  { slug: 'pengguna', judul: 'Pengguna', modul: 'pengguna', baris: [barisDariFungsi('pengguna:manage', 'pengguna', getPenggunaActionsForRole)] },
  { slug: 'publik', judul: 'Publik', modul: null, baris: barisDariMatrix(publicMatrix, 'publik') },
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

  const { matrix: semuaMatrix, flow: semuaFlow } = await muatSemuaPengaturan()
  const overrideMatrix = new Map(semuaMatrix.map((row) => [`${row.modul}|${row.role}`, row]))
  const overrideFlow = new Map(semuaFlow.map((row) => [`${row.modul}|${row.tahap}|${row.role}`, row]))

  const sebagaiAksi = (value: unknown): PermissionAction[] =>
    Array.isArray(value) ? value.filter((v): v is PermissionAction => typeof v === 'string') : []

  function efektifMatrix(modul: string, role: Role) {
    const row = overrideMatrix.get(`${modul}|${role}`)
    if (row) {
      return { aksi: row.aktif ? sebagaiAksi(row.aksi) : [], cakupan: row.cakupan, aktif: row.aktif }
    }
    return { aksi: getModuleActionsForRole(role, modul), cakupan: getModuleScopeForRole(role, modul) ?? 'global', aktif: true }
  }

  function FormSetelanModul({ modul, judul }: { modul: string; judul: string }) {
    return (
      <form action={simpanMatrixAction} className="mt-4 space-y-3 border-t pt-4 text-foreground">
        <input type="hidden" name="modul" value={modul} />
        <div className="space-y-1">
          <h3 className="font-medium">Setelan {judul}</h3>
          <p className="text-sm text-muted-foreground">
            Perubahan langsung berlaku setelah disimpan. Hilangkan centang Aktif untuk mencabut semua izin modul ini bagi role tersebut; tombol kembalikan memakai matrix.ts. Menu samping mengikuti
            kode; penegakan izin mengikuti setelan ini.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left">
              <tr><th className="p-2">Role</th><th className="p-2">Aksi</th><th className="p-2">Cakupan</th><th className="p-2">Aktif</th></tr>
            </thead>
            <tbody>
              {SEMUA_ROLE.map((role) => {
                const ef = efektifMatrix(modul, role)
                return (
                  <tr key={role} className="border-t border-border">
                    <td className="p-2 font-medium whitespace-nowrap">{formatRoleLabel(role)}</td>
                    <td className="p-2">
                      {AKSI_URUTAN.map((aksi) => (
                        <label key={aksi} className="mr-3 inline-flex items-center gap-1">
                          <input type="checkbox" name={`aksi:${role}`} value={aksi} defaultChecked={ef.aksi.includes(aksi)} className="size-4 accent-primary" />
                          {LABEL_AKSI[aksi]}
                        </label>
                      ))}
                    </td>
                    <td className="p-2">
                      <select name={`cakupan:${role}`} defaultValue={ef.cakupan} aria-label={`Cakupan untuk ${formatRoleLabel(role)}`} className="rounded-md border bg-transparent px-2 py-1.5 text-sm">
                        {CAKUPAN_PILIHAN.map((pilihan) => (
                          <option key={pilihan.value} value={pilihan.value}>{pilihan.label}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-2">
                      <input type="checkbox" name={`aktif:${role}`} defaultChecked={ef.aktif} className="size-4 accent-primary" aria-label={`Setelan aktif untuk ${formatRoleLabel(role)}`} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="submit" name="intent" value="simpan" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform duration-150 hover:bg-primary/90 active:scale-[0.97]">
            Simpan setelan
          </button>
          <button type="submit" name="intent" value="reset" className="rounded-full border px-4 py-2 text-sm transition-transform duration-150 active:scale-[0.97]">
            Kembalikan ke kode
          </button>
        </div>
      </form>
    )
  }

  function FormSetelanFlow({ modul, tahap, label }: { modul: string; tahap: string; label: string }) {
    return (
      <form action={simpanFlowAction} className="space-y-3 border-t pt-4 text-foreground">
        <input type="hidden" name="modul" value={modul} />
        <input type="hidden" name="tahap" value={tahap} />
        <div className="space-y-1">
          <h3 className="font-medium">{label}</h3>
          <p className="text-sm text-muted-foreground">Hanya berlaku pada tahap ini. Tanpa setelan flow, matrix biasa yang berlaku.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left">
              <tr><th className="p-2">Role</th><th className="p-2">Aksi</th><th className="p-2">Aktif</th></tr>
            </thead>
            <tbody>
              {SEMUA_ROLE.map((role) => {
                const row = overrideFlow.get(`${modul}|${tahap}|${role}`)
                const aksiEf = row ? (row.aktif ? sebagaiAksi(row.aksi) : []) : getModuleActionsForRole(role, modul)
                const aktifEf = row ? row.aktif : true
                return (
                  <tr key={role} className="border-t border-border">
                    <td className="p-2 font-medium whitespace-nowrap">{formatRoleLabel(role)}</td>
                    <td className="p-2">
                      {AKSI_URUTAN.map((aksi) => (
                        <label key={aksi} className="mr-3 inline-flex items-center gap-1">
                          <input type="checkbox" name={`aksi:${role}`} value={aksi} defaultChecked={aksiEf.includes(aksi)} className="size-4 accent-primary" />
                          {LABEL_AKSI[aksi]}
                        </label>
                      ))}
                    </td>
                    <td className="p-2">
                      <input type="checkbox" name={`aktif:${role}`} defaultChecked={aktifEf} className="size-4 accent-primary" aria-label={`Flow aktif untuk ${formatRoleLabel(role)}`} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="submit" name="intent" value="simpan" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform duration-150 hover:bg-primary/90 active:scale-[0.97]">
            Simpan setelan flow
          </button>
          <button type="submit" name="intent" value="reset" className="rounded-full border px-4 py-2 text-sm transition-transform duration-150 active:scale-[0.97]">
            Kembalikan ke kode
          </button>
        </div>
      </form>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Matrix Hak Akses"
        description="Keadaan matriks izin yang berlaku untuk seluruh dashboard. Perubahan matriks dilakukan lewat kode (modules/authorization/domain/matrix.ts) dan dirilis melalui PR."
      />

      <div className="flex flex-col gap-4 border-y py-4 text-foreground">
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
      </div>

      <Tabs defaultValue={BAGIAN[0].slug}>
        <TabsList variant="line" className="h-auto flex-wrap justify-start group-data-horizontal/tabs:h-auto">
          {BAGIAN.map((bagian) => (
            <TabsTrigger key={bagian.slug} value={bagian.slug}>
              {bagian.judul}
              <span className="ml-1.5 rounded-full bg-muted px-1.5 text-[11px] tabular-nums">{bagian.baris.length}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {BAGIAN.map((bagian) => (
          <TabsContent key={bagian.slug} value={bagian.slug} className="mt-4">
            <div className="overflow-x-auto rounded-lg border">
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
                        <span className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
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
            </div>
            {bagian.modul && <FormSetelanModul modul={bagian.modul} judul={bagian.judul} />}
          </TabsContent>
        ))}
      </Tabs>

      <section className="space-y-4 border-t pt-6">
        <div className="space-y-1">
          <h2 className="text-lg font-medium">Setelan flow</h2>
          <p className="text-sm text-muted-foreground">Izin khusus pada tahap tertentu, dikelola Owner seperti matrix.</p>
        </div>
        {FLOW_KATALOG.map((entry) => (
          <FormSetelanFlow key={`${entry.modul}|${entry.tahap}`} modul={entry.modul} tahap={entry.tahap} label={entry.label} />
        ))}
      </section>

      <p className="text-sm text-muted-foreground">
        Switch menunjukkan role yang boleh mengakses sumber daya tersebut; tulisan kecil di bawah switch adalah cakupannya (global, pw, pc, lembaga, atau self). Switch nonaktif karena matriks dikelola
        lewat kode.
      </p>
    </div>
  )
}
