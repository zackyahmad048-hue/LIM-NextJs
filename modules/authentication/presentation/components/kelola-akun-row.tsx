'use client'

import { useState, useTransition } from 'react'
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
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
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

const inputClass = 'w-full rounded-md border bg-transparent px-3 py-2 text-sm'

function pesanGagal(result: { error?: string; errors?: Record<string, string[]> }): string {
  if ('errors' in result && result.errors) return Object.values(result.errors).flat().join(' ')
  return ('error' in result && result.error) || 'Aksi gagal.'
}

export function KelolaAkunRow({ user, opsiPeran, isSelf }: Props) {
  const [mode, setMode] = useState<Mode | null>(null)
  const [pending, startTransition] = useTransition()
  const [sandiSementara, setSandiSementara] = useState<string | null>(null)
  const [role, setRole] = useState(user.role)
  const opsiPeranAktif = opsiPeran.find((p) => p.value === role)
  const pilihanUnit = opsiPeranAktif?.opsiUnit ?? []

  function kirim(formData: FormData, action: (data: FormData) => Promise<ActionResult<{ id: string }>>, sukses: string, onSukses?: () => void) {
    startTransition(async () => {
      const result = await action(formData)
      if (!result.success) {
        toast.error(pesanGagal(result))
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

  const bisaKelola = !isSelf && user.role !== 'OWNER'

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

      <Dialog open={mode !== null} onOpenChange={(open) => { if (!open) { setMode(null); setSandiSementara(null) } }}>
        <DialogContent>
          {mode === 'edit' && (
            <form onSubmit={(e) => { e.preventDefault(); simpan(e.currentTarget) }} className="space-y-4">
              <DialogHeader>
                <DialogTitle>Ubah akun</DialogTitle>
                <DialogDescription>{user.email}</DialogDescription>
              </DialogHeader>
              <div className="space-y-2">
                <Label htmlFor={`nama-${user.id}`}>Nama</Label>
                <Input id={`nama-${user.id}`} name="name" defaultValue={user.name ?? ''} required maxLength={120} />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`email-${user.id}`}>Email</Label>
                <Input id={`email-${user.id}`} name="email" type="email" defaultValue={user.email} required autoComplete="off" />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setMode(null)} disabled={pending}>Batal</Button>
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
              <div className="space-y-2">
                <Label htmlFor={`peran-${user.id}`}>Peran</Label>
                <select id={`peran-${user.id}`} name="role" className={inputClass} value={role} onChange={(e) => setRole(e.target.value)} required>
                  {opsiPeran.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
              </div>
              {opsiPeranAktif?.butuhUnit && (
                <div className="space-y-2">
                  <Label htmlFor={`unit-${user.id}`}>Unit</Label>
                  <select id={`unit-${user.id}`} name="unitId" className={inputClass} defaultValue={user.unitId ?? ''} required>
                    <option value="">— Pilih unit —</option>
                    {pilihanUnit.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
                  </select>
                </div>
              )}
              <p className="text-xs text-muted-foreground">Peran OWNER tidak dapat diubah di halaman ini.</p>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setMode(null)} disabled={pending}>Batal</Button>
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
              <p className="text-sm text-muted-foreground">
                {user.nonaktifAt
                  ? 'Akun dapat login kembali setelah diaktifkan.'
                  : 'Akun tidak bisa login, sesi dicabut, dan API key dinonaktifkan. Data historis tetap tersimpan.'}
              </p>
              {user.nonaktifAt && (
                <p className="text-sm text-muted-foreground">API key lama tetap mati; buat ulang bila perlu.</p>
              )}
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setMode(null)} disabled={pending}>Batal</Button>
                <Button type="submit" disabled={pending}>{user.nonaktifAt ? 'Aktifkan' : 'Nonaktifkan'}</Button>
              </DialogFooter>
            </form>
          )}

          {mode === 'reset' && (
            <form onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData()
              data.set('userId', user.id)
              startTransition(async () => {
                const result = await resetPasswordAction(data)
                if (!result.success) { toast.error(pesanGagal(result)); return }
                if (result.data) setSandiSementara(result.data.temporaryPassword)
              })
            }} className="space-y-4">
              <DialogHeader>
                <DialogTitle>Reset sandi</DialogTitle>
                <DialogDescription>{user.name || user.email}</DialogDescription>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">Sesi akun akan dicabut dan pengguna wajib mengganti sandi saat login berikutnya.</p>
              {sandiSementara && (
                <div role="status" className="rounded-md border p-3 text-sm">
                  <p className="font-medium">Sandi sementara (tampil sekali):</p>
                  <code className="break-all">{sandiSementara}</code>
                </div>
              )}
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setMode(null)} disabled={pending}>Tutup</Button>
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
              <p className="text-sm text-muted-foreground">Akun dihapus lunak: data historis tetap ada, sesi dicabut, dan akun tidak bisa login.</p>
              <div className="space-y-2">
                <Label htmlFor={`alasan-${user.id}`}>Alasan (minimal 10 karakter)</Label>
                <Textarea id={`alasan-${user.id}`} name="reason" required minLength={10} maxLength={500} rows={3} />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`konfirmasi-${user.id}`}>Ketik email akun untuk konfirmasi</Label>
                <Input id={`konfirmasi-${user.id}`} name="confirmEmail" type="email" required autoComplete="off" />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setMode(null)} disabled={pending}>Batal</Button>
                <Button type="submit" variant="destructive" disabled={pending}>Hapus</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
