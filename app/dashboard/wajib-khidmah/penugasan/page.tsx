import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Penugasan' }
import Link from 'next/link'
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { listPenugasan } from '@/modules/wajib-khidmah/presentation/queries/list-penugasan.query'
import { PenugasanTable } from './penugasan-table'
import { listPenugasanOptions } from '@/modules/wajib-khidmah/presentation/queries/penugasan-options.query'
import { createPenugasanAction } from '@/modules/wajib-khidmah/presentation/actions/create-penugasan.action'
import { withRequiredSessionTenant, withModuleGuard } from '@/lib/auth'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

export default function WkPenugasanPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Wajib Khidmah — Penugasan"
        actions={
          <>
            <Link href="/dashboard/wajib-khidmah/permohonan" className="rounded-md border px-3 py-2 text-sm">Permohonan</Link>
            <Link href="/dashboard/wajib-khidmah/laporan" className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground">Input Laporan</Link>
          </>
        }
      />
      <PenugasanForm />
      <PenugasanList />
    </div>
  )
}

async function PenugasanForm() {
  const options = await withModuleGuard('wajib-khidmah', 'create', () => listPenugasanOptions())
  if (!options) return null
  if (options.guruBantu.length === 0 || options.lembaga.length === 0) {
    return <EmptyState title="Belum bisa membuat penugasan" description="Butuh profil guru bantu dan lembaga mitra aktif terlebih dahulu." />
  }
  return (
    <section className="max-w-3xl space-y-3">
      <h2 className="font-medium">Tempatkan Guru Bantu</h2>
      <ActionForm action={createPenugasanAction} submitLabel="Simpan Penugasan">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Guru bantu" name="guruBantuId">
            <select id="guruBantuId" name="guruBantuId" required className="w-full rounded-md border bg-transparent px-3 py-2">
              {options.guruBantu.map((g) => <option key={g.id} value={g.id}>{g.user.name}</option>)}
            </select>
          </FormField>
          <FormField label="Lembaga" name="lembagaId">
            <select id="lembagaId" name="lembagaId" required className="w-full rounded-md border bg-transparent px-3 py-2">
              {options.lembaga.map((l) => <option key={l.id} value={l.id}>{l.namaLembaga}</option>)}
            </select>
          </FormField>
          <FormField label="Penanggung jawab" name="dosenPenanggungId">
            <select id="dosenPenanggungId" name="dosenPenanggungId" required className="w-full rounded-md border bg-transparent px-3 py-2">
              {options.penanggung.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </FormField>
          <FormField label="Mandat pengawas (PW/PC, opsional)" name="mandatPengawasId">
            <select id="mandatPengawasId" name="mandatPengawasId" className="w-full rounded-md border bg-transparent px-3 py-2">
              <option value="">—</option>
              {options.pengawas.map((u) => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
            </select>
          </FormField>
          <FormField label="Tanggal mulai" name="tanggalMulai">
            <input id="tanggalMulai" name="tanggalMulai" type="date" required className="w-full rounded-md border bg-transparent px-3 py-2" />
          </FormField>
          <FormField label="Tanggal seleksi (opsional)" name="tanggalSeleksi">
            <input id="tanggalSeleksi" name="tanggalSeleksi" type="date" className="w-full rounded-md border bg-transparent px-3 py-2" />
          </FormField>
          <FormField label="Target jamaah mingguan (opsional)" name="targetJamaahMingguan">
            <input id="targetJamaahMingguan" name="targetJamaahMingguan" type="number" min={1} className="w-full rounded-md border bg-transparent px-3 py-2" />
          </FormField>
        </div>
      </ActionForm>
    </section>
  )
}

async function PenugasanList() {
  const rows = await withRequiredSessionTenant(() => listPenugasan())
  if (rows.length === 0) return <EmptyState title="Belum ada penugasan" description="Penugasan guru bantu akan tampil di sini." />
  return <PenugasanTable rows={rows.map((p) => ({ id: p.id, guruBantu: p.guruBantu?.user.name ?? p.guruBantuId, lembaga: p.lembaga?.namaLembaga ?? p.lembagaId, status: p.status }))} />
}
