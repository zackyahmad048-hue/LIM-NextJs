'use client'

import { useActionState } from 'react'
import type { ActionResult } from '@/types/api'
import { FormAlert } from '@/components/forms/form-alert'

type Action = (formData: FormData) => Promise<ActionResult<unknown>>

export function TransitionButton({ action, id, fieldName, label, className }: { action: Action; id: string; fieldName: string; label: string; className?: string }) {
  const [state, formAction, pending] = useActionState(async (_prev: ActionResult<unknown>, fd: FormData) => action(fd), { success: false })
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <form action={formAction} className="inline">
        <input type="hidden" name={fieldName} value={id} />
        <button type="submit" disabled={pending} className={className ?? 'inline-flex min-h-11 items-center rounded-xl border px-3 text-sm hover:bg-accent disabled:opacity-50'}>
          {pending ? 'Memproses…' : label}
        </button>
      </form>
      {state.error ? <FormAlert message={state.error} /> : null}
    </span>
  )
}
