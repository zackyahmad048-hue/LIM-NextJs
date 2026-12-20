'use client'

import { useActionState } from 'react'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StickyActionBar } from '@/components/forms/sticky-action-bar'
import type { ActionResult } from '@/types/api'

export type ActionFn = (formData: FormData) => Promise<ActionResult<unknown>>

export function ActionForm({
  action,
  children,
  submitLabel = 'Simpan',
  className,
  sticky = false,
}: {
  action: ActionFn
  children: React.ReactNode
  submitLabel?: string
  className?: string
  /** Form panjang: tombol utama di StickyActionBar mobile. */
  sticky?: boolean
}) {
  const [state, formAction, pending] = useActionState(async (_prev: ActionResult<unknown>, formData: FormData) => action(formData), { success: false })

  const tombol = (
    <Button
      type="submit"
      disabled={pending}
      className={sticky ? 'w-full md:mt-4 md:w-auto' : 'mt-4 w-full md:w-auto'}
    >
      {pending ? 'Menyimpan…' : submitLabel}
    </Button>
  )

  return (
    <form action={formAction} className={className}>
      {state.error && (
        <p role="alert" className="mb-4 flex items-start gap-1.5 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{state.error}</span>
        </p>
      )}
      {state.errors && Object.keys(state.errors).length > 0 && (
        <ul role="alert" className="mb-4 list-disc space-y-1 rounded-xl bg-destructive/10 p-3 pl-7 text-sm text-destructive">
          {Object.values(state.errors).flat().map((msg, i) => (
            <li key={i}>{msg}</li>
          ))}
        </ul>
      )}
      {state.success && <p role="status" className="mb-4 rounded-xl bg-success/10 p-3 text-sm text-success">Berhasil disimpan.</p>}
      {children}
      {sticky ? <StickyActionBar>{tombol}</StickyActionBar> : tombol}
    </form>
  )
}

export function FieldError({ errors, name }: { errors?: Record<string, string[]>; name: string }) {
  const list = errors?.[name]
  if (!list?.length) return null
  return (
    <p id={`${name}-error`} role="alert" className="flex items-start gap-1.5 text-sm text-destructive">
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{list[0]}</span>
    </p>
  )
}
