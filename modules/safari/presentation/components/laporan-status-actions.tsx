'use client'

import { useActionState } from 'react'
import { sendLaporanSafariAction } from '@/modules/safari/presentation/actions/send-laporan-safari.action'
import { deleteLaporanSafariDraftAction } from '@/modules/safari/presentation/actions/delete-laporan-safari-draft.action'
import { deleteLaporanSafariSentAction } from '@/modules/safari/presentation/actions/delete-laporan-safari-sent.action'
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
    <span className="inline-flex flex-col items-start gap-1">
      <span className="inline-flex items-center gap-2">
        {status === 'DRAFT' && canKirim && (
          <form
            action={sendAction}
            className="inline"
            onSubmit={(e) => { if (!confirm('Kirim laporan ini? Setelah terkirim tidak dapat diubah.')) e.preventDefault() }}
          >
            <input type="hidden" name="jenis" value={jenis} />
            <input type="hidden" name="id" value={id} />
            <button type="submit" disabled={sendPending} className="rounded-md px-2 py-1 text-xs text-primary hover:bg-muted disabled:opacity-50">
              {sendPending ? 'Mengirim…' : 'Kirim'}
            </button>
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
            <button type="submit" disabled={delDraftPending} className="rounded-md px-2 py-1 text-xs text-destructive hover:bg-muted disabled:opacity-50">
              {delDraftPending ? 'Menghapus…' : 'Hapus Draft'}
            </button>
          </form>
        )}
      </span>
      {status === 'DIKIRIM' && canHapusTerkirim && (
        <form
          action={delSentAction}
          className="inline-flex items-center gap-1"
          onSubmit={(e) => { if (!confirm('Hapus laporan TERKIRIM ini? Panitia harus mengisi ulang. Tindakan ini tercatat audit.')) e.preventDefault() }}
        >
          <input type="hidden" name="jenis" value={jenis} />
          <input type="hidden" name="id" value={id} />
          <input name="alasan" required minLength={10} placeholder="Alasan (min. 10 karakter)" className="w-44 rounded-md border bg-transparent px-2 py-1 text-xs" />
          <button type="submit" disabled={delSentPending} className="rounded-md px-2 py-1 text-xs text-destructive hover:bg-muted disabled:opacity-50">
            {delSentPending ? 'Menghapus…' : 'Hapus Terkirim'}
          </button>
        </form>
      )}
      {error && (
        <span role="alert" className="text-xs font-medium text-destructive">{error}</span>
      )}
    </span>
  )
}
