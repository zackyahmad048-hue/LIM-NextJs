'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { DetailDialog } from '@/components/data/detail-dialog'
import { StatusBadge } from '@/components/data/status-badge'
import { LaporanStatusActions } from './laporan-status-actions'
import {
  LAPORAN_SAFARI_FIELDS,
  LAPORAN_SAFARI_JUDUL,
  type JenisLaporanSafari,
  type LaporanSafariRow,
} from '@/modules/safari/domain/laporan-safari.types'

const formatWaktu = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Jakarta',
})

/**
 * Dialog baca-saja satu laporan Panitia Safari Daerah.
 *
 * Isian per jenis datang datar dari `LAPORAN_SAFARI_FIELDS` (4 sampai 8 field),
 * jadi tidak diakordeon: tidak ada sub-bagian panjang yang perlu disembunyikan.
 * Aksi kirim/hapus memakai ulang `LaporanStatusActions` supaya aturan status
 * (draft boleh dikirim, terkirim tidak) hidup di satu tempat.
 *
 * Tombol aksi hanya dirender untuk peran yang berhak.
 */
export function LaporanDetailDialog({
  row,
  jenis,
  canEdit,
  canKirim,
  canHapus,
  closeHref,
  editHref,
  prevHref,
  nextHref,
  posisi,
  total,
  panitiaLabel,
}: {
  row: LaporanSafariRow
  jenis: JenisLaporanSafari
  canEdit: boolean
  canKirim: boolean
  canHapus: boolean
  closeHref: string
  editHref?: string
  prevHref?: string
  nextHref?: string
  posisi?: number
  total?: number
  /** "KODE — Nama panitia"; tanpa ini dialog menampilkan id mentah ke pengguna. */
  panitiaLabel?: string
}) {
  const router = useRouter()

  const navigation =
    posisi !== undefined && total !== undefined && (prevHref || nextHref)
      ? {
          posisi,
          total,
          onSebelumnya: prevHref ? () => router.push(prevHref) : undefined,
          onBerikutnya: nextHref ? () => router.push(nextHref) : undefined,
        }
      : undefined

  const terkirim = row.status === 'DIKIRIM'

  return (
    <DetailDialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen) router.push(closeHref)
      }}
      title={`Laporan ${jenis}`}
      description={LAPORAN_SAFARI_JUDUL[jenis]}
      status={
        <StatusBadge label={terkirim ? 'Terkirim' : 'Draft'} variant={terkirim ? 'success' : 'neutral'} />
      }
      meta={[
        { label: 'Panitia', value: panitiaLabel || '—' },
        { label: 'Periode', value: row.periode },
        { label: 'Dibuat', value: formatWaktu.format(new Date(row.createdAt)) },
        { label: 'Terakhir diubah', value: formatWaktu.format(new Date(row.updatedAt)) },
      ]}
      actions={
        <>
          {canEdit && editHref ? (
            <Link
              href={editHref}
              className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground hover:bg-primary/80"
            >
              Ubah
            </Link>
          ) : null}
          <LaporanStatusActions
            jenis={jenis}
            id={row.id}
            status={row.status}
            canKirim={canKirim}
            canHapusDraft={canHapus}
            canHapusTerkirim={canHapus}
          />
        </>
      }
      navigation={navigation}
    >
      <dl className="grid gap-3 sm:grid-cols-2">
        {LAPORAN_SAFARI_FIELDS[jenis].map((field) => {
          const nilai = row[field.name]
          const teks =
            nilai === null || nilai === undefined || nilai === '' ? '—' : String(nilai)
          return (
            <div key={field.name} className="space-y-0.5">
              <dt className="text-xs text-muted-foreground">{field.label}</dt>
              <dd className="text-sm">{teks}</dd>
            </div>
          )
        })}
      </dl>
      {terkirim ? (
        <p className="text-xs text-muted-foreground">
          Laporan sudah terkirim. Perubahan setelah terkirim hanya oleh pengelola dan tercatat di audit.
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Laporan masih draft. Setelah dikirim, panitia tidak dapat mengubahnya lagi.
        </p>
      )}
    </DetailDialog>
  )
}
