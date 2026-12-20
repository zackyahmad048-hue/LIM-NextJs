'use client'

import { useActionState, useState } from 'react'
import { deleteJurnalAction } from '@/modules/safari/presentation/actions/delete-jurnal.action'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormAlert } from '@/components/forms/form-alert'
import type { ActionResult } from '@/types/api'

/**
 * Form hapus jurnal dengan dua tata letak (pola sama dengan LaporanStatusActions):
 * - `inline` (daftar kartu/baris): tombol "Hapus" ringkas yang membuka lipatan
 *   input alasan + tombol, tanpa label besar — kartu daftar tidak membengkak.
 * - `stacked` (footer dialog): disclosure "Hapus…" tertutup secara default;
 *   "Aksi berbahaya" + input alasan baru muncul saat dibuka, supaya footer
 *   tetap pendek dan aksi utama terlihat.
 *
 * Konfirmasi (confirm), validasi alasan (min. 10), dan aksi hapus tidak berubah
 * antar-layout; yang berubah hanya tata letak.
 */
export function JurnalDeleteForm({
  jurnalId,
  layout = 'inline',
}: {
  jurnalId: string
  layout?: 'inline' | 'stacked'
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => deleteJurnalAction(formData),
    { success: false } as ActionResult<unknown>,
  )
  const [buka, setBuka] = useState(false)

  const konfirmasi = (e: React.FormEvent<HTMLFormElement>) => {
    if (!confirm('Hapus jurnal ini? Tindakan ini tercatat audit.')) e.preventDefault()
  }

  if (layout === 'stacked') {
    return (
      <form action={formAction} className="space-y-3" onSubmit={konfirmasi}>
        <input type="hidden" name="id" value={jurnalId} />
        <Button
          type="button"
          variant="outline"
          aria-expanded={buka}
          onClick={() => setBuka((v) => !v)}
          className="min-h-11 w-full border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          Hapus…
        </Button>
        {buka ? (
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">Aksi berbahaya</p>
            <div className="space-y-2">
              <label htmlFor={`alasan-hapus-${jurnalId}`} className="text-sm font-medium text-foreground">
                Alasan hapus (wajib)
              </label>
              <Input
                id={`alasan-hapus-${jurnalId}`}
                name="alasan"
                required
                minLength={10}
                placeholder="Tulis alasan, minimal 10 karakter"
                aria-label="Alasan hapus jurnal"
              />
            </div>
            <Button
              type="submit"
              variant="outline"
              disabled={pending}
              className="min-h-11 w-full border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              {pending ? 'Menghapus…' : 'Hapus jurnal'}
            </Button>
          </div>
        ) : null}
        {state.error ? <FormAlert message={state.error} /> : null}
      </form>
    )
  }

  return (
    <form
      action={formAction}
      className="inline-flex flex-wrap items-center gap-2"
      onSubmit={konfirmasi}
    >
      <input type="hidden" name="id" value={jurnalId} />
      <Button
        type="button"
        variant="ghost"
        aria-expanded={buka}
        onClick={() => setBuka((v) => !v)}
        className="min-h-11 text-destructive hover:bg-destructive/10 hover:text-destructive"
      >
        Hapus
      </Button>
      {buka ? (
        <>
          <Input
            name="alasan"
            required
            minLength={10}
            placeholder="Alasan (min. 10 karakter)"
            className="w-44 min-w-[11rem]"
            aria-label="Alasan hapus jurnal"
          />
          <Button
            type="submit"
            variant="outline"
            disabled={pending}
            className="min-h-11 border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            {pending ? 'Menghapus…' : 'Hapus jurnal'}
          </Button>
        </>
      ) : null}
      {state.error ? <FormAlert message={state.error} className="w-full" /> : null}
    </form>
  )
}