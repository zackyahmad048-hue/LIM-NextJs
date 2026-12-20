'use client'

import { useActionState } from 'react'
import { deleteJurnalAction } from '@/modules/safari/presentation/actions/delete-jurnal.action'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
        className="inline-flex flex-wrap items-center gap-2"
        onSubmit={(e) => { if (!confirm('Hapus jurnal ini? Tindakan ini tercatat audit.')) e.preventDefault() }}
      >
        <input type="hidden" name="id" value={jurnalId} />
        <Input name="alasan" required minLength={10} placeholder="Alasan (min. 10 karakter)" className="w-44 min-w-[11rem]" aria-label="Alasan hapus jurnal" />
        <Button type="submit" variant="ghost" disabled={pending} className="text-destructive hover:text-destructive">
          {pending ? 'Menghapus…' : 'Hapus'}
        </Button>
      </form>
      {state.error && (
        <span role="alert" className="text-sm font-medium text-destructive">{state.error}</span>
      )}
    </span>
  )
}
