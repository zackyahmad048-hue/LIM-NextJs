'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { LaporanFormState } from '@/modules/fresh-start/presentation/laporan-form.types'

type PilihanDelegasi = { id: string; namaDelegasi: string; titikDakwah: string; titikMukim: string }

type JurnalFormProps = {
  tanggal: Date
  action: (state: LaporanFormState, formData: FormData) => Promise<LaporanFormState>
  delegasi: PilihanDelegasi[]
}

function FieldCheckbox({ name, label }: { name: string; label: string }) {
  return (
    <label className="flex items-center gap-2">
      <input type="checkbox" name={name} className="h-4 w-4 rounded border" />
      <span className="text-sm">{label}</span>
    </label>
  )
}

function Box({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="border rounded-lg p-4 space-y-3">
      <h4 className="font-medium text-sm">{title}</h4>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

export function JurnalForm({ tanggal, action, delegasi }: JurnalFormProps) {
  const [state, setState] = useState<LaporanFormState>({ ok: false, message: '' })
  const [pending, setPending] = useState(false)

  const inputTanggal = new Date(tanggal).toISOString().split('T')[0]

  const handleSubmit = async (formData: FormData) => {
    setPending(true)
    const result = await action(state, formData)
    setState(result)
    setPending(false)
  }

  return (
    <>
      {state.message && (
        <div className={`rounded-md p-3 text-sm ${state.ok ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
          {state.ok
            ? state.message
            : [state.message, ...(state.errors ? Object.values(state.errors).flat() : [])].join(' ')}
        </div>
      )}
      <form action={handleSubmit} className="space-y-6">
        <input type="hidden" name="tanggal" value={inputTanggal} />

        <Box title="Pilih Delegasi">
          <select name="delegasiId" className="w-full rounded-md border bg-transparent px-3 py-2 text-sm" defaultValue={delegasi[0]?.id}>
            {delegasi.map((d) => (
              <option key={d.id} value={d.id}>
                {d.namaDelegasi} — {d.titikDakwah} / {d.titikMukim}
              </option>
            ))}
          </select>
        </Box>

        <Box title="Kulmin Umum / Kuliah Subuh">
          <FieldCheckbox name="kultum.dilaksanakan" label="Kultum dilaksanakan" />
          <div className="grid sm:grid-cols-2 gap-3">
            <input type="text" name="kultum.isi" placeholder="Isi kultum" className="border rounded px-2 py-1 text-sm" />
            <input
              type="number"
              name="kultum.jumlahJamaah"
              min="0"
              placeholder="Jumlah jamaah"
              className="border rounded px-2 py-1 text-sm"
            />
          </div>
          <textarea name="kultum.catatan" placeholder="Catatan" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
        </Box>

        <Box title="Muasyaroh">
          <FieldCheckbox name="muasyaroh.dilaksanakan" label="Muasyaroh dilaksanakan" />
          <textarea name="muasyaroh.catatan" placeholder="Catatan" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
        </Box>

        <Box title="Imam Shalat">
          <div className="grid grid-cols-3 gap-4">
            <FieldCheckbox name="imam.subuh" label="Subuh" />
            <FieldCheckbox name="imam.dzuhur" label="Dzuhur" />
            <FieldCheckbox name="imam.ashar" label="Ashar" />
            <FieldCheckbox name="imam.maghrib" label="Maghrib" />
            <FieldCheckbox name="imam.isya" label="Isya" />
          </div>
        </Box>

        <Box title="Shalat Tarawih">
          <FieldCheckbox name="tarawih.dilaksanakan" label="Tarawih dilaksanakan" />
        </Box>

        <Box title="Mengajar TPQ">
          <FieldCheckbox name="tpq.dilaksanakan" label="TPQ dilaksanakan" />
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="number"
              name="tpq.jumlahSantri"
              min="0"
              placeholder="Jumlah santri"
              className="border rounded px-2 py-1 text-sm"
            />
            <input type="text" name="tpq.pelajaran" placeholder="Pelajaran" className="border rounded px-2 py-1 text-sm" />
          </div>
        </Box>

        <Box title="Kuliah Subuh">
          <FieldCheckbox name="kuliahSubuh.dilaksanakan" label="Kuliah subuh dilaksanakan" />
          <div className="grid sm:grid-cols-2 gap-3">
            <input type="text" name="kuliahSubuh.isi" placeholder="Isi" className="border rounded px-2 py-1 text-sm" />
            <input
              type="number"
              name="kuliahSubuh.jumlahJamaah"
              min="0"
              placeholder="Jumlah jamaah"
              className="border rounded px-2 py-1 text-sm"
            />
          </div>
          <textarea name="kuliahSubuh.catatan" placeholder="Catatan" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
        </Box>

        <Box title="Ziarah Makam">
          <FieldCheckbox name="ziarah.dilaksanakan" label="Ziarah dilaksanakan" />
          <textarea name="ziarah.catatan" placeholder="Catatan" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
        </Box>

        <Box title="Bakti Sosial">
          <FieldCheckbox name="bakti.dilaksanakan" label="Bakti dilaksanakan" />
          <textarea name="bakti.catatan" placeholder="Catatan" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
        </Box>

        <Box title="Kendala">
          <FieldCheckbox name="kendala.ada" label="Ada kendala" />
          <textarea name="kendala.catatan" placeholder="Catatan kendala" className="w-full border rounded px-2 py-1 text-sm resize-none" rows={2} />
        </Box>

        <Button type="submit" disabled={pending}>{pending ? 'Menyimpan...' : 'Simpan Jurnal'}</Button>
      </form>
    </>
  )
}