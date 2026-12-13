'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { FieldError } from '@/components/forms/action-form'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

type PanitiaPilihan = { id: string; kodeIndeks: string; nama: string }
type DelegasiPilihan = { id: string; namaDelegasi: string; kodeIndeks: string }

export function AkunForm({
  action,
  panitia,
  delegasi,
}: {
  action: (state: LaporanFormState, formData: FormData) => Promise<LaporanFormState>
  panitia: PanitiaPilihan[]
  delegasi: DelegasiPilihan[]
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false })

  return (
    <form action={formAction} className="space-y-4">
      <div aria-live="polite">
        {state.message && (
          <p className={state.ok ? 'rounded-md bg-success/10 p-2 text-sm text-success' : 'rounded-md bg-destructive/10 p-2 text-sm text-destructive'}>
            {state.message}
          </p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="nama" className="text-sm font-medium">Nama</label>
          <input id="nama" name="nama" required className="w-full rounded-md border bg-transparent px-3 py-2 text-sm" />
          <FieldError errors={state.errors} name="nama" />
        </div>
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium">Email user (sesi login)</label>
          <input id="email" name="email" type="email" required className="w-full rounded-md border bg-transparent px-3 py-2 text-sm" />
          <FieldError errors={state.errors} name="email" />
        </div>
        <div className="space-y-1">
          <label htmlFor="userId" className="text-sm font-medium">User ID user utama (wajib untuk akun delegasi)</label>
          <input id="userId" name="userId" className="w-full rounded-md border bg-transparent px-3 py-2 text-sm" />
          <FieldError errors={state.errors} name="userId" />
        </div>
        <div className="space-y-1">
          <label htmlFor="jenisAkun" className="text-sm font-medium">Jenis akun</label>
          <select id="jenisAkun" name="jenisAkun" className="w-full rounded-md border bg-transparent px-3 py-2 text-sm">
            <option value="PANITIA_SAFARI_DAERAH">Panitia Safari Daerah</option>
            <option value="ADMIN_SAFARI_RAMADAN">Admin Safari Ramadan</option>
            <option value="ADMIN_SEKRETARIAT">Admin Sekretariat</option>
            <option value="OWNER">Owner</option>
            <option value="DELEGASI_SAFARI_RAMADAN">Akun Delegasi</option>
          </select>
          <FieldError errors={state.errors} name="jenisAkun" />
        </div>
        <div className="space-y-1">
          <label htmlFor="panitiaSafariDaerahId" className="text-sm font-medium">Panitia (kosongkan untuk pengelola)</label>
          <select id="panitiaSafariDaerahId" name="panitiaSafariDaerahId" className="w-full rounded-md border bg-transparent px-3 py-2 text-sm">
            <option value="">— tidak ada —</option>
            {panitia.map((item) => (
              <option key={item.id} value={item.id}>{item.kodeIndeks} — {item.nama}</option>
            ))}
          </select>
          <FieldError errors={state.errors} name="panitiaSafariDaerahId" />
        </div>
        <div className="space-y-1">
          <label htmlFor="delegasiSafariRamadanId" className="text-sm font-medium">Profil delegasi (khusus akun delegasi)</label>
          <select id="delegasiSafariRamadanId" name="delegasiSafariRamadanId" className="w-full rounded-md border bg-transparent px-3 py-2 text-sm">
            <option value="">— tidak ada —</option>
            {delegasi.map((item) => (
              <option key={item.id} value={item.id}>{item.namaDelegasi} — {item.kodeIndeks}</option>
            ))}
          </select>
          <FieldError errors={state.errors} name="delegasiSafariRamadanId" />
        </div>
      </div>
      <Button type="submit" disabled={pending}>{pending ? 'Menyimpan…' : 'Simpan Akun'}</Button>
    </form>
  )
}
