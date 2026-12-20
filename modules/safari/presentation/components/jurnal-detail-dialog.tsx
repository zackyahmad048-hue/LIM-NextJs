'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { DetailDialog } from '@/components/data/detail-dialog'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { JurnalDeleteForm } from './jurnal-delete-form'
import { JURNAL_SECTIONS } from '@/modules/safari/domain/jurnal-safari.fields'
import { formatNilaiJurnal } from '@/modules/safari/presentation/format-nilai'
import type { JurnalSafariRecord } from '@/modules/safari/domain/jurnal-safari.repository'

const formatTanggal = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
})

const formatWaktu = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Jakarta',
})

/**
 * Dialog baca-saja satu jurnal, dibuka dari tabel isian atau sel roster.
 *
 * Seksi A/B/C dirender sebagai Accordion read-only dengan tombol buka/tutup semua.
 * Tidak ada badge status: jurnal tidak punya keadaan draft/terkirim (langsung
 * terkirim saat disimpan), jadi badge akan selalu berisi kata yang sama dan hanya
 * menambah bunyi tanpa menambah informasi.
 *
 * Tombol aksi hanya dirender untuk peran yang berhak; tidak berhak tidak dirender,
 * bukan dirender lalu ditolak.
 */
export function JurnalDetailDialog({
  row,
  canEdit,
  canDelete,
  closeHref,
  editHref,
  prevHref,
  nextHref,
  posisi,
  total,
}: {
  row: JurnalSafariRecord & { delegasiNama: string }
  canEdit: boolean
  canDelete: boolean
  closeHref: string
  editHref?: string
  prevHref?: string
  nextHref?: string
  posisi?: number
  total?: number
}) {
  const router = useRouter()
  const [buka, setBuka] = useState<string[]>(JURNAL_SECTIONS.map((s) => s.title))

  const navigation =
    posisi !== undefined && total !== undefined && (prevHref || nextHref)
      ? {
          posisi,
          total,
          // replace, bukan push: menutup/pindah baris tidak menumpuk riwayat, jadi
          // tombol Kembali browser tidak membuka dialog yang sama berulang.
          onSebelumnya: prevHref ? () => router.replace(prevHref) : undefined,
          onBerikutnya: nextHref ? () => router.replace(nextHref) : undefined,
        }
      : undefined

  return (
    <DetailDialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen) router.replace(closeHref)
      }}
      title={row.delegasiNama ? `Jurnal ${row.delegasiNama}` : 'Jurnal'}
      description={formatTanggal.format(new Date(row.tanggal))}
      meta={[
        { label: 'Pengirim', value: row.delegasiNama || '—' },
        { label: 'Tanggal jurnal', value: formatTanggal.format(new Date(row.tanggal)) },
        { label: 'Disimpan', value: formatWaktu.format(new Date(row.createdAt)) },
        { label: 'Terakhir diubah', value: formatWaktu.format(new Date(row.updatedAt)) },
      ]}
      actions={
        (canEdit && editHref) || canDelete ? (
          <div className="space-y-3">
            {canEdit && editHref ? (
              <Link
                href={editHref}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80 sm:w-auto"
              >
                Perbaiki
              </Link>
            ) : null}
            {canEdit && editHref && canDelete ? <div className="border-t border-border" aria-hidden="true" /> : null}
            {canDelete ? (
              <div className="space-y-3 pt-1">
                <p className="text-sm font-medium text-muted-foreground">Aksi berbahaya</p>
                <JurnalDeleteForm jurnalId={row.id} />
              </div>
            ) : null}
          </div>
        ) : null
      }
      navigation={navigation}
    >
      <div className="flex justify-end">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setBuka(buka.length === JURNAL_SECTIONS.length ? [] : JURNAL_SECTIONS.map((s) => s.title))}
        >
          {buka.length === JURNAL_SECTIONS.length ? 'Tutup semua' : 'Buka semua'}
        </Button>
      </div>
      <Accordion multiple value={buka} onValueChange={(v) => setBuka(v as string[])}>
        {JURNAL_SECTIONS.map((section) => (
          <AccordionItem key={section.title} value={section.title}>
            <AccordionTrigger>{section.title}</AccordionTrigger>
            <AccordionContent>
              <dl className="grid gap-3 sm:grid-cols-2">
                {section.fields.map((field) => (
                  <div key={field.name} className="space-y-0.5">
                    <dt className="text-sm text-muted-foreground">{field.label}</dt>
                    <dd className="text-sm break-words">
                      {formatNilaiJurnal(row as unknown as Record<string, unknown>, field)}
                    </dd>
                  </div>
                ))}
              </dl>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </DetailDialog>
  )
}
