'use client'

import { useActionState } from 'react'
import { resetSandiDelegasiAction } from '../actions/reset-sandi-delegasi.action'
import { HasilSandiSekali } from './delegasi-akun-form'
import type { ActionResult } from '@/types/api'

type HasilReset = { delegasiId: string; email: string; temporaryPassword: string }

/** ADR-019: tombol reset sandi delegasi; sandi baru tampil sekali di hasil. */
export function ResetSandiDelegasiButton({ delegasiId }: { delegasiId: string }) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult<unknown>, formData: FormData) => resetSandiDelegasiAction(formData),
    { success: false } as ActionResult<HasilReset>,
  )
  const hasil = state.success && state.data ? state.data : null

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <form
        action={formAction}
        className="inline"
        onSubmit={(e) => {
          if (!confirm('Reset kata sandi delegasi ini? Sesi aktifnya dicabut dan sandi baru hanya tampil sekali.')) e.preventDefault()
        }}
      >
        <input name="id" value={delegasiId} type="hidden" readOnly />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md border border-transparent bg-transparent px-2 py-1 text-xs text-primary hover:bg-muted disabled:opacity-50"
        >
          {pending ? 'Menyimpan…' : 'Reset sandi'}
        </button>
      </form>
      {state.error && <span role="alert" className="text-xs font-medium text-destructive">{state.error}</span>}
      {hasil && <HasilSandiSekali email={hasil.email} password={hasil.temporaryPassword} judul="Sandi delegasi" />}
    </span>
  )
}
