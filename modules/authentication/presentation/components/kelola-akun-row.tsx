'use client'

import { useState, useTransition } from 'react'
import { AlertCircle } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FormField } from '@/components/forms/form-field'
import { NativeSelect } from '@/components/forms/native-select'
import {
  deactivateUserAction,
  deleteUserAction,
  reactivateUserAction,
  resetPasswordAction,
  updateUserAction,
  updateUserRoleAction,
} from '../actions/manage-user.action'
import type { OpsiPeran } from './form-buat-akun'
import type { ActionResult } from '@/types/api'

type Mode = 'edit' | 'role' | 'active' | 'reset' | 'delete'

type Props = {
  user: {
    id: string
    name: string | null
    email: string
    role: string
    nonaktifAt: Date | null
    unitId?: string | null
  }
  opsiPeran: OpsiPeran[]
  isSelf: boolean
}

const KELAS_DIALOG_MOBILE =
  'top-auto bottom-0 left-0 max-h-[90dvh] max-w-none translate-x-0 translate-y-0 overflow-y-auto rounded-t-2xl rounded-b-none p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:max-w-none md:top-1/2 md:bottom-auto md:left-1/2 md:max-h-none md:max-w-md md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl md:p-6'

function pesanGagal(result: { error?: string; errors?: Record<string, string[]> }): string {
  if ('errors' in result && result.errors) return Object.values(result.errors).flat().join(' ')
  return ('error' in result && result.error) || 'Aksi gagal.'
}

export function KelolaAkunRow({ user, opsiPeran, isSelf }: Props) {
  const [mode, setMode] = useState<Mode | null>(null)
  const [pending, startTransition] = useTransition()
  const [sandiSementara, setSandiSementara] = useState<string | null>(null)
  const [role, setRole] = useState(user.role)
  const [pesanError, setPesanError] = useState<string | null>(null)
  const opsiPeranAktif = opsiPeran.find((p) => p.value === role)
  const pilihanUnit = opsiPeranAktif?.opsiUnit ?? []

  function kirim(formData: FormData, action: (data: FormData) => Promise<ActionResult<{ id: string }>>, sukses: string, onSukses?: () => void) {
    setPesanError(null)
    startTransition(async () => {
      const result = await action(formData)
      if (!result.success) {
        const pesan = pesanGagal(result)
        setPesanError(pesan)
        toast.error(pesan)
        return
      }
      toast.success(sukses)
      onSukses?.()
      setMode(null)
    })
  }

  function simpan(form: HTMLFormElement) {
    const data = new FormData(form)
    data.set('userId', user.id)
    void kirim(data, updateUserAction, 'Akun diperbarui')
  }

  function simpanPeran(form: HTMLFormElement) {
    const data = new FormData(form)
    data.set('userId', user.id)
    void kirim(data, updateUserRoleAction, 'Peran diperbarui')
  }

  function tutup(open: boolean) {
    if (open) return
    setMode(null)
    setSandiSementara(null)
    setPesanError(null)
  }

  const bisaKelola = !isSelf && user.role !== 'OWNER'

  const pesanGagalTampil = pesanError ? (
    <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{pesanError}</span>
    </p>
  ) : null

  return (
    <>
      <div className="flex flex-wrap items-center gap-1">
        <Button variant="ghost" size="sm" onClick={() => setMode('edit')}>Ubah</Button>
        {bisaKelola && (
          <>
            <Button variant="ghost" size="sm" onClick={() => setMode('role')}>Peran</Button>
            <Button variant="ghost" size="sm" onClick={() => setMode('active')}>
              {user.nonaktifAt ? 'Aktifkan' : 'Nonaktifkan'}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setMode('reset')}>Reset sandi</Button>
            <Button variant="ghost" size="sm" onClick={() => setMode('delete')}>Hapus</Button>
          </>
        )}
      </div>

      <Dialog open={mode !== null} onOpenChange={tutup}>
        <DialogContent className={KELAS_DIALOG_MOBILE}>
          {mode === 'edit' && (
            <form onSubmit={(e) => { e.preventDefault(); simpan(e.currentTarget) }} className="space-y-4">
              <DialogHeader>
                <DialogTitle>Ubah akun</DialogTitle>
                <DialogDescription>{user.email}</DialogDescription>
              </DialogHeader>
              {pesanGagalTampil}
              <FormField label="Nama" name={`nama-${user.id}`}>
                <Input id={`nama-${user.id}`} name="name" defaultValue={user.name ?? ''} required maxLength={120} autoComplete="off" />
              </FormField>
              <FormField label="Email" name={`email-${user.id}`}>
                <Input id={`email-${user.id}`} name="email" type="email" inputMode="email" defaultValue={user.email} required autoComplete="off" />
              </FormField>
              <DialogFooter className="sm:flex-col-reverse sm:justify-start md:flex-row md:justify-end [&>button]:w-full md:[&>button]:w-auto">
                <Button type="button" variant="outline" onClick={() => tutup(false)} disabled={pending}>Batal</Button>
                <Button type="submit" disabled={pending}>Simpan</Button>
              </DialogFooter>
            </form>
          )}

          {mode === 'role' && (
            <form onSubmit={(e) => { e.preventDefault(); simpanPeran(e.currentTarget) }} className="space-y-4">
              <DialogHeader>
                <DialogTitle>Ubah peran</DialogTitle>
                <DialogDescription>{user.name || user.email}</DialogDescription>
              </DialogHeader>
              {pesanGagalTampil}
              <FormField label="Peran" name={`peran-${user.id}`} required>
                <NativeSelect id={`peran-${user.id}`} name="role" value={role} onChange={(e) => setRole(e.target.value)} required>
                  {opsiPeran.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                </NativeSelect>
              </FormField>
              {opsiPeranAktif?.butuhUnit && (
                <FormField label="Unit" name={`unit-${user.id}`} required>
                  <NativeSelect id={`unit-${user.id}`} name="unitId" defaultValue={user.unitId ?? ''} required>
                    <option value="">— Pilih unit —</option>
                    {pilihanUnit.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
                  </NativeSelect>
                </FormField>
              )}
              <p className="text-sm text-muted-foreground">Peran OWNER tidak dapat diubah di halaman ini.</p>
              <DialogFooter className="sm:flex-col-reverse sm:justify-start md:flex-row md:justify-end [&>button]:w-full md:[&>button]:w-auto">
                <Button type="button" variant="outline" onClick={() => tutup(false)} disabled={pending}>Batal</Button>
                <Button type="submit" disabled={pending}>Simpan</Button>
              </DialogFooter>
            </form>
          )}

          {mode === 'active' && (
            <form onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData()
              data.set('userId', user.id)
              void kirim(data, user.nonaktifAt ? reactivateUserAction : deactivateUserAction, user.nonaktifAt ? 'Akun diaktifkan' : 'Akun dinonaktifkan')
            }} className="space-y-4">
              <DialogHeader>
                <DialogTitle>{user.nonaktifAt ? 'Aktifkan akun?' : 'Nonaktifkan akun?'}</DialogTitle>
                <DialogDescription>{user.name || user.email}</DialogDescription>
              </DialogHeader>
              {pesanGagalTampil}
              <p className="text-sm text-muted-foreground">
                {user.nonaktifAt
                  ? 'Akun dapat login kembali setelah diaktifkan.'
                  : 'Akun tidak bisa login, sesi dicabut, dan API key dinonaktifkan. Data historis tetap tersimpan.'}
              </p>
              {user.nonaktifAt && (
                <p className="text-sm text-muted-foreground">API key lama tetap mati; buat ulang bila perlu.</p>
              )}
              <DialogFooter className="sm:flex-col-reverse sm:justify-start md:flex-row md:justify-end [&>button]:w-full md:[&>button]:w-auto">
                <Button type="button" variant="outline" onClick={() => tutup(false)} disabled={pending}>Batal</Button>
                <Button type="submit" disabled={pending}>{user.nonaktifAt ? 'Aktifkan' : 'Nonaktifkan'}</Button>
              </DialogFooter>
            </form>
          )}

          {mode === 'reset' && (
            <form onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData()
              data.set('userId', user.id)
              setPesanError(null)
              startTransition(async () => {
                const result = await resetPasswordAction(data)
                if (!result.success) {
                  const pesan = pesanGagal(result)
                  setPesanError(pesan)
                  toast.error(pesan)
                  return
                }
                if (result.data) setSandiSementara(result.data.temporaryPassword)
              })
            }} className="space-y-4">
              <DialogHeader>
                <DialogTitle>Reset sandi</DialogTitle>
                <DialogDescription>{user.name || user.email}</DialogDescription>
              </DialogHeader>
              {pesanGagalTampil}
              <p className="text-sm text-muted-foreground">Sesi akun akan dicabut dan pengguna wajib mengganti sandi saat login berikutnya.</p>
              {sandiSementara && (
                <div role="status" className="rounded-xl border p-3 text-sm">
                  <p className="font-medium">Sandi sementara (tampil sekali):</p>
                  <code className="break-all">{sandiSementara}</code>
                </div>
              )}
              <DialogFooter className="sm:flex-col-reverse sm:justify-start md:flex-row md:justify-end [&>button]:w-full md:[&>button]:w-auto">
                <Button type="button" variant="outline" onClick={() => tutup(false)} disabled={pending}>Tutup</Button>
                {!sandiSementara && <Button type="submit" disabled={pending}>Reset</Button>}
              </DialogFooter>
            </form>
          )}

          {mode === 'delete' && (
            <form onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              data.set('userId', user.id)
              void kirim(data, deleteUserAction, 'Akun dihapus')
            }} className="space-y-4">
              <DialogHeader>
                <DialogTitle>Hapus akun</DialogTitle>
                <DialogDescription>{user.name || user.email}</DialogDescription>
              </DialogHeader>
              {pesanGagalTampil}
              <p className="text-sm text-muted-foreground">Akun dihapus lunak: data historis tetap ada, sesi dicabut, dan akun tidak bisa login.</p>
              <FormField label="Alasan (minimal 10 karakter)" name={`alasan-${user.id}`} required>
                <Textarea id={`alasan-${user.id}`} name="reason" required minLength={10} maxLength={500} rows={3} className="min-h-24 rounded-xl" />
              </FormField>
              <FormField label="Ketik email akun untuk konfirmasi" name={`konfirmasi-${user.id}`} required>
                <Input id={`konfirmasi-${user.id}`} name="confirmEmail" type="email" inputMode="email" required autoComplete="off" />
              </FormField>
              <DialogFooter className="sm:flex-col-reverse sm:justify-start md:flex-row md:justify-end [&>button]:w-full md:[&>button]:w-auto">
                <Button type="button" variant="outline" onClick={() => tutup(false)} disabled={pending}>Batal</Button>
                <Button type="submit" variant="destructive" disabled={pending}>Hapus</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
