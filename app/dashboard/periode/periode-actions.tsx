'use client'

import { useActionState } from 'react'
import type { ActionResult } from '@/types/api'

type ActionFn = (formData: FormData) => Promise<ActionResult<unknown>>

export function DeletePeriodeForm({ action, id }: { action: ActionFn; id: string }) {
  const [, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => action(formData),
    { success: false },
  )

  return (
    <form
      action={formAction}
      className="inline"
      onSubmit={(e) => {
        if (!confirm('Hapus periode ini?')) e.preventDefault()
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-md border border-transparent bg-transparent px-2 py-1 text-sm text-destructive hover:bg-muted disabled:opacity-50"
      >
        {pending ? 'Menghapus…' : 'Hapus'}
      </button>
    </form>
  )
}
