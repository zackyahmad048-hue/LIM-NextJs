import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { fetchRekapBulanan } from '@/modules/wajib-khidmah/presentation/queries/fetch-rekap-bulanan.query'
import type { StatusAbsensi } from '@/modules/wajib-khidmah/domain/absensi.types'

interface RekapBulananPageProps {
  penugasanId: string
  initialBulan: number
  initialTahun: number
}

const hariBulan = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
const namaBulan = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

export async function RekapBulananPage({
  penugasanId,
  initialBulan,
  initialTahun,
}: RekapBulananPageProps) {
  const { data } = await fetchRekapBulanan(penugasanId, initialBulan, initialTahun)
  const rekap = data

  const statusColors: Record<StatusAbsensi, string> = {
    HADIR: 'bg-green-100 text-green-800',
    IZIN: 'bg-blue-100 text-blue-800',
    SICK: 'bg-yellow-100 text-yellow-800',
    ALFA: 'bg-red-100 text-red-800',
    REMUKAN: 'bg-gray-100 text-gray-800',
  }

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
              <p className="text-xs text-muted-foreground">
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
              <p className="text-xs text-muted-foreground">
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
              <p className="text-xs text-muted-foreground">Orang per kegiatan</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Kehadiran</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rekap.persentaseKehadiran.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">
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
          {rekap?.detailHarian && rekap.detailHarian.length > 0 ? (
            <div className="space-y-2">
              <div className="overflow-x-auto rounded-md border">
                <table className="w-full min-w-[420px] text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="sticky left-0 z-10 bg-muted/50 px-4 py-2 text-left">Hari</th>
                      <th className="px-4 py-2 text-right">Status</th>
                      <th className="px-4 py-2 text-right">Jamaah</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rekap.detailHarian.map((item) => {
                      const tgl = new Date(item.tanggal)
                      const hari = hariBulan[tgl.getDay()]
                      const tanggal = `${tgl.getDate()} ${namaBulan[tgl.getMonth()]}`
                      return (
                        <tr key={item.tanggal.toISOString()} className="border-t">
                          <td className="sticky left-0 z-10 bg-background px-4 py-2">{`${hari}, ${tanggal}`}</td>
                          <td className="px-4 py-2 text-right">
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[item.status]}`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-2 text-right">{item.jumlahJamaah ?? '-'}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-muted-foreground md:hidden">Geser ke samping untuk melihat kolom lain.</p>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">Tidak ada data detail</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}