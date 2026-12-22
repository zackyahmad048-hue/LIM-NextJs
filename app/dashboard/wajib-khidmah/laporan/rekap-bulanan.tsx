import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { fetchRekapBulanan } from '@/modules/wajib-khidmah/presentation/queries/fetch-rekap-bulanan.query'

import { RekapDetailTable, type DetailRow } from './rekap-detail-table'
import { getJakartaDateParts } from '@/modules/shared/domain/jakarta-date'

interface RekapBulananPageProps {
  penugasanId: string
  initialBulan: number
  initialTahun: number
}

const namaBulan = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

const HARI_INDONESIA = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

/** Format "d MMMM" di zona Asia/Jakarta tanpa date-fns. */
function formatTanggalWib(year: number, month: number, day: number): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

export async function RekapBulananPage({
  penugasanId,
  initialBulan,
  initialTahun,
}: RekapBulananPageProps) {
  const { data } = await fetchRekapBulanan(penugasanId, initialBulan, initialTahun)
  const rekap = data

  const detailRows: DetailRow[] = rekap?.detailHarian?.map((item) => {
    const tgl = new Date(item.tanggal)
    // Pakai helper WIB agar hari/tanggal konsisten di server dan client
    const { year, month, day } = getJakartaDateParts(tgl)
    // Hitung nama hari dari bagian tanggal WIB (UTC), bukan zona server
    const hari = HARI_INDONESIA[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
    const tanggalWib = formatTanggalWib(year, month, day)
    return {
      id: item.tanggal.toISOString(),
      tanggal: tanggalWib,
      hari,
      status: item.status,
      jumlahJamaah: item.jumlahJamaah ?? null,
    }
  }) ?? []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/dashboard/wajib-khidmah/penugasan" className="text-sm text-muted-foreground hover:text-foreground">
          ← Kembali
        </Link>
        <h2 className="text-xl font-semibold">Rekap Bulanan</h2>
      </div>

      {!rekap && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              Tidak ada data absensi untuk {namaBulan[initialBulan]} {initialTahun}
            </p>
          </CardContent>
        </Card>
      )}

      {rekap && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hadir</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rekap.totalHadir}</div>
              <p className="text-sm text-muted-foreground">
                {Math.round((rekap.totalHadir / rekap.hariEfektif) * 100)}% dari hari kerja
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Izin/Sakit</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rekap.totalIzin + rekap.totalSick}</div>
              <p className="text-sm text-muted-foreground">
                {rekap.totalIzin} izin, {rekap.totalSick} sakit
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rata-Rata Jamaah</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {rekap.rataRataJamaah ? rekap.rataRataJamaah.toFixed(1) : '0'}
              </div>
              <p className="text-sm text-muted-foreground">Orang per kegiatan</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Kehadiran</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rekap.persentaseKehadiran.toFixed(1)}%</div>
              <p className="text-sm text-muted-foreground">
                Dari {rekap.hariEfektif} hari
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Detail Harian</CardTitle>
          <CardDescription>Ringkasan kehadiran per hari</CardDescription>
        </CardHeader>
        <CardContent>
          {detailRows.length > 0 ? (
            <RekapDetailTable rows={detailRows} />
          ) : (
            <p className="text-muted-foreground text-sm">Tidak ada data detail</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}