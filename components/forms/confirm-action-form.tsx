'use client'

import { useActionState } from 'react'
import type { ActionResult } from '@/types/api'

export type ConfirmActionFn = (formData: FormData) => Promise<ActionResult<unknown>>

/**
 * Form server-action kecil dengan dialog konfirmasi.
 * Dipakai di server component karena onSubmit tidak bisa ditulis di sana.
 */
export function ConfirmActionForm({
  action,
  label,
  confirmMessage,
  className,
  buttonClassName,
  fields,
}: {
  action: ConfirmActionFn
  label: string
  confirmMessage: string
  className?: string
  buttonClassName?: string
  fields: Record<string, string>
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => action(formData),
    { success: false } as ActionResult<unknown>,
  )

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <form
        action={formAction}
        className={className ?? 'inline'}
        onSubmit={(e) => {
          if (!confirm(confirmMessage)) e.preventDefault()
        }}
      >
        {Object.entries(fields).map(([name, value]) => (
          <input key={name} name={name} value={value} type="hidden" readOnly />
        ))}
        <button
          type="submit"
          disabled={pending}
          className={buttonClassName ?? 'rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-muted-foreground hover:bg-muted disabled:opacity-50'}
        >
          {pending ? 'Menyimpan…' : label}
        </button>
      </form>
      {state.error && (
        <span role="alert" className="text-xs font-medium text-destructive">{state.error}</span>
      )}
    </span>
  )
}
