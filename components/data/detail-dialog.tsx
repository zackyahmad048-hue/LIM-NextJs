"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { XIcon } from "lucide-react"
import { cn } from "cn"

export interface DetailDialogMetaItem {
  label: string
  value: React.ReactNode
}

export interface DetailDialogNavigation {
  /** Urutan baris yang sedang dilihat, 1-based. */
  posisi: number
  total: number
  onSebelumnya?: () => void
  onBerikutnya?: () => void
}

/**
 * Kerangka dialog baca-saja untuk satu data (jurnal, laporan, dan sejenisnya).
 *
 * Isi, badge status, dan tombol aksi diterima dari pemakai supaya kerangka ini
 * tidak tahu soal domain. Di layar sempit dialog menempel bawah dan lebar penuh;
 * di layar lebar jadi dialog tengah. Tutup dengan Escape, tombol X, atau ketuk
 * di luar; fokus kembali ke pemicu (dikerjakan primitif Base UI Dialog).
 */
export function DetailDialog({
  open,
  onOpenChange,
  title,
  description,
  status,
  meta,
  children,
  actions,
  navigation,
  className,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  /** Satu baris di bawah judul, contoh nama panitia. */
  description?: string
  /** Badge status, dirender apa adanya di kanan judul. */
  status?: React.ReactNode
  /** Blok info pengirim/waktu, dipisahkan dari isi pakai Separator. */
  meta?: DetailDialogMetaItem[]
  children: React.ReactNode
  /** Tombol aksi sesuai hak aktor. Aksi yang tidak berhak tidak dirender. */
  actions?: React.ReactNode
  navigation?: DetailDialogNavigation
  className?: string
}) {
  const bisaSebelumnya = Boolean(navigation && navigation.onSebelumnya && navigation.posisi > 1)
  const bisaBerikutnya = Boolean(
    navigation && navigation.onBerikutnya && navigation.posisi < navigation.total,
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        // Tombol bawaan primitif berbahasa Inggris ("Close"); dipakai sendiri
        // supaya nama tombolnya Indonesia tanpa mengutak-atik components/ui.
        showCloseButton={false}
        className={cn(
          // Mobile: bottom sheet penuh-lebar, tinggi dibatasi.
          "top-auto bottom-0 left-0 max-h-[90dvh] max-w-none translate-x-0 translate-y-0 gap-4 overflow-y-auto rounded-t-xl rounded-b-none px-5 pt-5 scroll-pb-28",
          // pb-0 hanya bila ada footer aksi sticky (agar menempel ke tepi bawah).
          // Tanpa aksi: beri padding bawah + safe-area supaya konten tidak mentok.
          actions ? "pb-0" : "pb-[calc(1.25rem+env(safe-area-inset-bottom))]",
          "motion-safe:duration-200 motion-reduce:duration-0",
          // Tablet ke atas: dialog tengah.
          "sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-w-2xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl sm:p-6 sm:scroll-pb-6",
          // Tiap tombol di dalam dialog (termasuk tombol X) kena 44px di layar
          // sempit; di layar lebar ukuran bawaannya dipakai lagi.
          "[&_button]:min-h-11 [&_button]:min-w-11 sm:[&_button]:min-h-8 sm:[&_button]:min-w-8",
          className,
        )}
      >
        <div className="mx-auto -mt-1 mb-1 h-1 w-10 rounded-full bg-muted sm:hidden" aria-hidden="true" />
        <DialogClose
          data-slot="dialog-close"
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute top-4 right-4 z-10 size-11 bg-secondary sm:size-8"
            />
          }
        >
          <XIcon />
          <span className="sr-only">Tutup</span>
        </DialogClose>

        {/* Judul ikut terlihat saat isi digulir (mobile: dialog menempel bawah);
            negatif-margin menutup padding DialogContent supaya rata tepi. */}
        <div className="sticky top-0 -mx-5 -mt-5 flex items-start justify-between gap-3 bg-popover px-5 pt-5 pr-14 pb-3 sm:-mx-6 sm:-mt-6 sm:px-6 sm:pt-6 sm:pb-4">
          <div className="space-y-1">
            <DialogTitle>{title}</DialogTitle>
            {description ? <DialogDescription>{description}</DialogDescription> : null}
          </div>
          {status ? <div className="shrink-0">{status}</div> : null}
        </div>

        {meta && meta.length > 0 ? (
          <>
            <dl className="grid gap-3 sm:grid-cols-2">
              {meta.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <dt className="text-sm text-muted-foreground">{item.label}</dt>
                  <dd className="text-sm break-words">{item.value}</dd>
                </div>
              ))}
            </dl>
            <Separator />
          </>
        ) : null}

        <div className="space-y-4">{children}</div>

        {/* Navigasi baris-per-baris hidup di alur konten, BUKAN di dalam footer
            sticky: baris nav (44px) + aksi utama (44px x2) membuat footer
            melampaui target <= 25% tinggi layar 640px. Di layar lebar footer
            statis, jadi urutan visualnya sama dengan sebelumnya. */}
        {navigation ? (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!bisaSebelumnya}
                onClick={navigation.onSebelumnya}
              >
                Sebelumnya
              </Button>
              <span className="text-muted-foreground">
                {navigation.posisi} dari {navigation.total}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!bisaBerikutnya}
                onClick={navigation.onBerikutnya}
              >
                Berikutnya
              </Button>
            </div>
            {/* Penjelasan nav disembunyikan di layar sempit; baris nav sudah jelas. */}
            <p className="hidden text-sm text-muted-foreground sm:block">
              Navigasi mengikuti halaman daftar saat ini.
            </p>
          </div>
        ) : null}

        {actions ? (
          // Mobile: blok aksi menempel di bawah layar supaya tetap terjangkau
          // tanpa menggulir sampai ujung isi; di layar lebar kembali mengalir.
          // Mobile: rapat (target footer tertutup <= 25% tinggi layar 640px);
          // layar lebar kembali ke ritme spasi standar.
          <div className="sticky bottom-0 -mx-5 border-t bg-popover px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:static sm:mx-0 sm:mb-0 sm:bg-transparent sm:px-0 sm:pt-4 sm:pb-0">
            <div className="flex flex-col gap-2 sm:gap-3">{actions}</div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
