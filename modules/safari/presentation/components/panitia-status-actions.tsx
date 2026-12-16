'use client'

import { useActionState } from 'react'
import { deactivatePanitiaSafariDaerahAction } from '@/modules/safari/presentation/actions/deactivate-panitia-safari-daerah.action'
import { restorePanitiaSafariDaerahAction } from '@/modules/safari/presentation/actions/restore-panitia-safari-daerah.action'
import type { ActionResult } from '@/types/api'

export function PanitiaStatusActions({
  panitiaId,
  status,
}: {
  panitiaId: string
  status: 'aktif' | 'nonaktif'
}) {
  const isActive = status === 'aktif'
  const action = isActive ? deactivatePanitiaSafariDaerahAction : restorePanitiaSafariDaerahAction
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => action(formData),
    { success: false } as ActionResult<unknown>,
  )

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <form
        action={formAction}
        className="inline"
        onSubmit={(e) => {
          const msg = isActive
            ? 'Nonaktifkan panitia ini? Data tidak dihapus dan bisa dipulihkan.'
            : 'Pulihkan panitia ini?'
          if (!confirm(msg)) e.preventDefault()
        }}
      >
        <input type="hidden" name="id" value={panitiaId} />
        <button
          type="submit"
          disabled={pending}
          className={
            isActive
              ? 'rounded-md px-2 py-1 text-xs text-destructive hover:bg-muted disabled:opacity-50'
              : 'rounded-md px-2 py-1 text-xs text-primary hover:bg-muted disabled:opacity-50'
          }
        >
          {pending ? 'Menyimpan…' : isActive ? 'Nonaktifkan' : 'Pulihkan'}
        </button>
      </form>
      {state.error && (
        <span role="alert" className="text-xs font-medium text-destructive">{state.error}</span>
      )}
    </span>
  )
}
