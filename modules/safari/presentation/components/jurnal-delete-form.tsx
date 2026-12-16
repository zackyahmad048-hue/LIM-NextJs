'use client'

import { useActionState } from 'react'
import { deleteJurnalAction } from '@/modules/safari/presentation/actions/delete-jurnal.action'
import type { ActionResult } from '@/types/api'

export function JurnalDeleteForm({ jurnalId }: { jurnalId: string }) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => deleteJurnalAction(formData),
    { success: false } as ActionResult<unknown>,
  )

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <form
        action={formAction}
        className="inline-flex items-center gap-1"
        onSubmit={(e) => { if (!confirm('Hapus jurnal ini? Tindakan ini tercatat audit.')) e.preventDefault() }}
      >
        <input type="hidden" name="id" value={jurnalId} />
        <input name="alasan" required minLength={10} placeholder="Alasan (min. 10 karakter)" className="w-44 rounded-md border bg-transparent px-2 py-1 text-xs" />
        <button type="submit" disabled={pending} className="rounded-md px-2 py-1 text-xs text-destructive hover:bg-muted disabled:opacity-50">
          {pending ? 'Menghapus…' : 'Hapus'}
        </button>
      </form>
      {state.error && (
        <span role="alert" className="text-xs font-medium text-destructive">{state.error}</span>
      )}
    </span>
  )
}
