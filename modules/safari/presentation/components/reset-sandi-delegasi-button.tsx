'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { resetSandiDelegasiAction } from '../actions/reset-sandi-delegasi.action'
import { HasilSandiSekali } from './delegasi-akun-form'
import type { ActionResult } from '@/types/api'
import { FormAlert } from '@/components/forms/form-alert'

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
        <Button type="submit" variant="ghost" size="sm" disabled={pending} className="text-primary-text">
          {pending ? 'Menyimpan…' : 'Reset sandi'}
        </Button>
      </form>
      {state.error ? <FormAlert message={state.error} /> : null}
      {hasil && <HasilSandiSekali email={hasil.email} password={hasil.temporaryPassword} judul="Sandi delegasi" />}
    </span>
  )
}
