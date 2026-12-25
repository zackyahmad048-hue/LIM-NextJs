'use client'

import { useActionState, useState } from 'react'
import { sendLaporanSafariAction } from '@/modules/safari/presentation/actions/send-laporan-safari.action'
import { deleteLaporanSafariDraftAction } from '@/modules/safari/presentation/actions/delete-laporan-safari-draft.action'
import { deleteLaporanSafariSentAction } from '@/modules/safari/presentation/actions/delete-laporan-safari-sent.action'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormAlert } from '@/components/forms/form-alert'
import type { ActionResult } from '@/types/api'
import type { JenisLaporanSafari } from '@/modules/safari/domain/laporan-safari.types'

function useAction(fn: (fd: FormData) => Promise<ActionResult<unknown>>) {
  return useActionState(async (_prev: ActionResult<unknown>, fd: FormData) => fn(fd), { success: false } as ActionResult<unknown>)
}

export function LaporanStatusActions({
  jenis,
  id,
  status,
  canKirim,
  canHapusDraft,
  canHapusTerkirim,
  layout = 'inline',
}: {
  jenis: JenisLaporanSafari
  id: string
  status: 'DRAFT' | 'DIKIRIM'
  canKirim: boolean
  canHapusDraft: boolean
  canHapusTerkirim: boolean
  layout?: 'inline' | 'stacked'
}) {
  const [sendState, sendAction, sendPending] = useAction(sendLaporanSafariAction)
  const [delDraftState, delDraftAction, delDraftPending] = useAction(deleteLaporanSafariDraftAction)
  const [delSentState, delSentAction, delSentPending] = useAction(deleteLaporanSafariSentAction)
  const error = sendState.error ?? delDraftState.error ?? delSentState.error
  const stacked = layout === 'stacked'
  // Footer dialog: bagian destruktif dilipat di balik disclosure "Hapus…"
  // (tertutup default) supaya footer pendek dan input alasan hanya muncul
  // saat dibuka. Hanya mode stacked (dialog); daftar tetap inline.
  const [bukaHapus, setBukaHapus] = useState(false)

  const kirim = status === 'DRAFT' && canKirim ? (
    <form
      action={sendAction}
      className={stacked ? 'w-full' : 'inline'}
      onSubmit={(e) => {
        if (!confirm('Kirim laporan ini? Setelah terkirim tidak dapat diubah.')) e.preventDefault()
      }}
    >
      <input type="hidden" name="jenis" value={jenis} />
      <input type="hidden" name="id" value={id} />
      <Button
        type="submit"
        variant={stacked ? 'default' : 'ghost'}
        disabled={sendPending}
        className={stacked ? 'min-h-11 w-full' : 'text-primary-text'}
      >
        {sendPending ? 'Mengirim…' : 'Kirim'}
      </Button>
    </form>
  ) : null

  const hapusDraft = status === 'DRAFT' && canHapusDraft ? (
    <form
      action={delDraftAction}
      className={stacked ? 'w-full' : 'inline'}
      onSubmit={(e) => {
        if (!confirm('Hapus draft laporan ini?')) e.preventDefault()
      }}
    >
      <input type="hidden" name="jenis" value={jenis} />
      <input type="hidden" name="id" value={id} />
      <Button
        type="submit"
        variant={stacked ? 'outline' : 'ghost'}
        disabled={delDraftPending}
        className={stacked ? 'min-h-11 w-full border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive' : 'text-destructive hover:text-destructive'}
      >
        {delDraftPending ? 'Menghapus…' : 'Hapus Draft'}
      </Button>
    </form>
  ) : null

  const hapusTerkirim = status === 'DIKIRIM' && canHapusTerkirim ? (
    <form
      action={delSentAction}
      className={stacked ? 'space-y-3' : 'inline-flex flex-wrap items-center gap-2'}
      onSubmit={(e) => {
        if (!confirm('Hapus laporan TERKIRIM ini? Panitia harus mengisi ulang. Tindakan ini tercatat audit.')) e.preventDefault()
      }}
    >
      <input type="hidden" name="jenis" value={jenis} />
      <input type="hidden" name="id" value={id} />
      {stacked ? (
        <div className="space-y-2">
          <label htmlFor={`alasan-hapus-${id}`} className="text-sm font-medium text-foreground">
            Alasan hapus (wajib)
          </label>
          <Input
            id={`alasan-hapus-${id}`}
            name="alasan"
            required
            minLength={10}
            placeholder="Tulis alasan, minimal 10 karakter"
            aria-label="Alasan hapus laporan terkirim"
          />
        </div>
      ) : (
        <Input name="alasan" required minLength={10} placeholder="Alasan (min. 10 karakter)" className="w-44 min-w-[11rem]" aria-label="Alasan hapus laporan terkirim" />
      )}
      <Button
        type="submit"
        variant={stacked ? 'outline' : 'ghost'}
        disabled={delSentPending}
        className={stacked ? 'min-h-11 w-full border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive' : 'text-destructive hover:text-destructive'}
      >
        {delSentPending ? 'Menghapus…' : 'Hapus Terkirim'}
      </Button>
    </form>
  ) : null

  if (!kirim && !hapusDraft && !hapusTerkirim && !error) return null

  if (!stacked) {
    return (
      <span className="inline-flex flex-col items-start gap-2">
        <span className="inline-flex flex-wrap items-center gap-2">{kirim}{hapusDraft}</span>
        {hapusTerkirim}
        {error && <FormAlert message={error} />}
      </span>
    )
  }

  const hasDestructive = Boolean(hapusDraft || hapusTerkirim)
  return (
    <div className="space-y-3">
      {kirim ? <div className="space-y-2">{kirim}</div> : null}
      {kirim && hasDestructive ? <div className="border-t border-border pt-3" aria-hidden="true" /> : null}
      {hasDestructive ? (
        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            aria-expanded={bukaHapus}
            onClick={() => setBukaHapus((v) => !v)}
            className="min-h-11 w-full border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            Hapus…
          </Button>
          {bukaHapus ? (
            <>
              <p className="text-sm font-medium text-muted-foreground">Aksi berbahaya</p>
              {hapusDraft}
              {hapusTerkirim}
            </>
          ) : null}
        </div>
      ) : null}
      {error ? <FormAlert message={error} /> : null}
    </div>
  )
}
