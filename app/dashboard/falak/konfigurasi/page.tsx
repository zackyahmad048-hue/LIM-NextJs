import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Jadwal Shalat' }
import { PageHeader } from '@/components/layout/page-header'
import { EmptyState } from '@/components/data/states'
import { ActionForm } from '@/components/forms/action-form'
import { FormField } from '@/components/forms/form-field'
import { withModuleGuard } from '@/lib/auth'
import { listJadwalShalat } from '@/modules/falak/presentation/queries/list-jadwal.query'
import { JadwalTable } from './jadwal-table'
import { generateJadwalAction } from '@/modules/falak/presentation/actions/generate-jadwal.action'
import { jakartaDateKey, shiftJakartaDateKey, utcMidnightForJakartaDateKey } from '@/modules/shared/domain/jakarta-date'

// Membaca sesi/DB tiap request; navigasi boleh menunggu (Cache Components tidak bisa mem-prerender).
export const instant = false

export default async function FalakJadwalPage() {
  const result = await withModuleGuard('falak', 'read', async () => {
    // Rentang 7 hari ke depan berdasarkan tanggal kalender WIB.
    const todayKey = jakartaDateKey(new Date())
    const from = utcMidnightForJakartaDateKey(todayKey)
    const to = utcMidnightForJakartaDateKey(shiftJakartaDateKey(todayKey, 7))
    return listJadwalShalat(from, to)
  })
  if (result === null) return <EmptyState title="Tidak ada akses" description="Role Anda tidak memiliki akses ke modul ini." />
  const rows = result
  return (
    <div className="space-y-8">
      <PageHeader title="Falak — Jadwal Shalat" description="7 hari ke depan" />
      <section className="max-w-xl space-y-3">
        <h2 className="font-medium">Generate Jadwal</h2>
        <ActionForm action={generateJadwalAction} submitLabel="Generate">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Tanggal" name="tanggal"><input name="tanggal" type="date" required className="w-full rounded-md border bg-transparent px-3 py-2" /></FormField>
            <FormField label="Mode waktu" name="modeWaktu">
              <select name="modeWaktu" className="w-full rounded-md border bg-transparent px-3 py-2">
                <option value="standar">Standar (zona)</option>
                <option value="istiwa">Istiwa (Dzuhur 12:03 WIs)</option>
              </select>
            </FormField>
          </div>
        </ActionForm>
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Jadwal</h2>
        {rows.length === 0 ? <EmptyState title="Belum ada jadwal" description="Generate jadwal terlebih dahulu." /> : (
          <JadwalTable rows={rows.map((j) => ({
            id: j.id,
            tanggal: new Date(j.tanggal).toLocaleDateString('id-ID', { timeZone: 'Asia/Jakarta' }),
            subuh: String((j as Record<string, unknown>).subuh ?? '—'),
            terbit: String((j as Record<string, unknown>).terbit ?? '—'),
            dzuhur: String((j as Record<string, unknown>).dzuhur ?? '—'),
            ashar: String((j as Record<string, unknown>).ashar ?? '—'),
            maghrib: String((j as Record<string, unknown>).maghrib ?? '—'),
            isya: String((j as Record<string, unknown>).isya ?? '—'),
          }))} />
        )}
      </section>
    </div>
  )
}
