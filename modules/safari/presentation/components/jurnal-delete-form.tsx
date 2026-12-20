'use client'

import { useActionState } from 'react'
import { deleteJurnalAction } from '@/modules/safari/presentation/actions/delete-jurnal.action'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormAlert } from '@/components/forms/form-alert'
import type { ActionResult } from '@/types/api'

export function JurnalDeleteForm({ jurnalId }: { jurnalId: string }) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => deleteJurnalAction(formData),
    { success: false } as ActionResult<unknown>,
  )

  return (
    <form
      action={formAction}
      className="space-y-3"
      onSubmit={(e) => {
        if (!confirm('Hapus jurnal ini? Tindakan ini tercatat audit.')) e.preventDefault()
      }}
    >
      <input type="hidden" name="id" value={jurnalId} />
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
      {state.error ? <FormAlert message={state.error} /> : null}
      <Button type="submit" variant="outline" disabled={pending} className="min-h-11 w-full border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive">
        {pending ? 'Menghapus…' : 'Hapus jurnal'} 
      </Button>
    </form>
  )
}
