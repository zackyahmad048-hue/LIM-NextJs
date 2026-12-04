'use client'

import Link from 'next/link'
import { ActionForm } from '@/components/forms/action-form'
import { submitAbsensiAction } from '@/modules/wajib-khidmah/presentation/actions/submit-absensi.action'
import type { StatusAbsensi } from '@/modules/wajib-khidmah/domain/absensi.types'

interface AttendanceFormProps {
  penugasanId: string
  hariIni: Date
}

const statusLabels: Record<StatusAbsensi, string> = {
  HADIR: 'Hadir',
  IZIN: 'Izin',
  SICK: 'Sakit',
  ALFA: 'Alfa',
  REMUKAN: 'Remukan',
}

export function AttendanceForm({ penugasanId, hariIni }: AttendanceFormProps) {
  const todayStr = hariIni.toISOString().slice(0, 10)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/wajib-khidmah/penugasan"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Kembali ke Penugasan
        </Link>
        <h2 className="text-xl font-semibold">Absensi Harian</h2>
      </div>

      <ActionForm action={submitAbsensiAction} submitLabel="Simpan Absensi" className="space-y-4">
        <input type="hidden" name="penugasanId" value={penugasanId} />

        <div className="space-y-1">
          <label htmlFor="tanggal" className="text-sm font-medium">
            Tanggal
          </label>
          <input
            type="date"
            name="tanggal"
            id="tanggal"
            defaultValue={todayStr}
            required
            className="w-full rounded-md border bg-transparent px-3 py-2"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="status" className="text-sm font-medium">
            Status Kehadiran
          </label>
          <select
            name="status"
            id="status"
            defaultValue="HADIR"
            className="w-full rounded-md border bg-transparent px-3 py-2"
          >
            {(Object.keys(statusLabels) as StatusAbsensi[]).map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="jumlahJamaah" className="text-sm font-medium">
            Jumlah Jamaah
          </label>
          <input
            type="number"
            name="jumlahJamaah"
            id="jumlahJamaah"
            min={0}
            placeholder="Mis: 25"
            className="w-full rounded-md border bg-transparent px-3 py-2"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="keterangan" className="text-sm font-medium">
            Keterangan (opsional)
          </label>
          <textarea
            name="keterangan"
            id="keterangan"
            rows={3}
            placeholder="Catatan tambahan..."
            className="w-full rounded-md border bg-transparent px-3 py-2"
          />
        </div>
      </ActionForm>
    </div>
  )
}