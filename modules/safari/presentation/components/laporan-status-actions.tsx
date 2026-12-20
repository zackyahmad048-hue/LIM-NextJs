'use client'

import { useActionState } from 'react'
import { sendLaporanSafariAction } from '@/modules/safari/presentation/actions/send-laporan-safari.action'
import { deleteLaporanSafariDraftAction } from '@/modules/safari/presentation/actions/delete-laporan-safari-draft.action'
import { deleteLaporanSafariSentAction } from '@/modules/safari/presentation/actions/delete-laporan-safari-sent.action'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
}: {
  jenis: JenisLaporanSafari
  id: string
  status: 'DRAFT' | 'DIKIRIM'
  canKirim: boolean
  canHapusDraft: boolean
  canHapusTerkirim: boolean
}) {
  const [sendState, sendAction, sendPending] = useAction(sendLaporanSafariAction)
  const [delDraftState, delDraftAction, delDraftPending] = useAction(deleteLaporanSafariDraftAction)
  const [delSentState, delSentAction, delSentPending] = useAction(deleteLaporanSafariSentAction)
  const error = sendState.error ?? delDraftState.error ?? delSentState.error

  return (
    <span className="inline-flex flex-col items-start gap-2">
      <span className="inline-flex flex-wrap items-center gap-2">
        {status === 'DRAFT' && canKirim && (
          <form
            action={sendAction}
            className="inline"
            onSubmit={(e) => { if (!confirm('Kirim laporan ini? Setelah terkirim tidak dapat diubah.')) e.preventDefault() }}
          >
            <input type="hidden" name="jenis" value={jenis} />
            <input type="hidden" name="id" value={id} />
            <Button type="submit" variant="ghost" disabled={sendPending} className="text-primary">
              {sendPending ? 'Mengirim…' : 'Kirim'}
            </Button>
          </form>
        )}
        {status === 'DRAFT' && canHapusDraft && (
          <form
            action={delDraftAction}
            className="inline"
            onSubmit={(e) => { if (!confirm('Hapus draft laporan ini?')) e.preventDefault() }}
          >
            <input type="hidden" name="jenis" value={jenis} />
            <input type="hidden" name="id" value={id} />
            <Button type="submit" variant="ghost" disabled={delDraftPending} className="text-destructive hover:text-destructive">
              {delDraftPending ? 'Menghapus…' : 'Hapus Draft'}
            </Button>
          </form>
        )}
      </span>
      {status === 'DIKIRIM' && canHapusTerkirim && (
        <form
          action={delSentAction}
          className="inline-flex flex-wrap items-center gap-2"
          onSubmit={(e) => { if (!confirm('Hapus laporan TERKIRIM ini? Panitia harus mengisi ulang. Tindakan ini tercatat audit.')) e.preventDefault() }}
        >
          <input type="hidden" name="jenis" value={jenis} />
          <input type="hidden" name="id" value={id} />
          <Input name="alasan" required minLength={10} placeholder="Alasan (min. 10 karakter)" className="w-44 min-w-[11rem]" aria-label="Alasan hapus laporan terkirim" />
          <Button type="submit" variant="ghost" disabled={delSentPending} className="text-destructive hover:text-destructive">
            {delSentPending ? 'Menghapus…' : 'Hapus Terkirim'}
          </Button>
        </form>
      )}
      {error && (
        <span role="alert" className="text-sm font-medium text-destructive">{error}</span>
      )}
    </span>
  )
}
