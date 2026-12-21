// modules/authentication/presentation/components/form-buat-akun.tsx
'use client'

import { useState, useTransition } from 'react'
import { FormAlert } from '@/components/forms/form-alert'
import { FormField } from '@/components/forms/form-field'
import { LEGEND_WAJIB } from '@/components/forms/form-section'
import { NativeSelect } from '@/components/forms/native-select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createUserAction } from '../actions/create-user.action'
import type { ActionResult } from '@/types/api'

export type OpsiUnit = { id: string; label: string }
export type OpsiPeran = { value: string; label: string; butuhUnit: boolean; opsiUnit: OpsiUnit[] }

type Hasil = ActionResult<{ id: string; name: string; email: string; mustChangePassword: boolean }>

export function FormBuatAkun({ peran }: { peran: OpsiPeran[] }) {
  const [hasil, setHasil] = useState<Hasil | null>(null)
  const [pending, startTransition] = useTransition()
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [sandi, setSandi] = useState('')
  const [peranTerpilih, setPeranTerpilih] = useState('')
  const [unitTerpilih, setUnitTerpilih] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(async () => {
      const r = await createUserAction(formData)
      setHasil(r)
      if (r.success) {
        // Form dikosongkan setelah akun berhasil dibuat.
        setNama('')
        setEmail('')
        setSandi('')
        setPeranTerpilih('')
        setUnitTerpilih('')
      }
    })
  }

  // Opsi unit sudah difilter server sesuai tingkat peran.
  const peranAktif = peran.find((p) => p.value === peranTerpilih) ?? null

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {hasil?.error ? <FormAlert message={hasil.error} className="rounded-xl bg-destructive/10 p-3" /> : null}
      {hasil?.errors && Object.keys(hasil.errors).length > 0 && (
        <ul role="alert" className="list-disc space-y-1 rounded-xl bg-destructive/10 p-3 pl-7 text-sm text-destructive">
          {Object.values(hasil.errors).flat().map((msg, i) => (
            <li key={i}>{msg}</li>
          ))}
        </ul>
      )}
      {hasil?.success && hasil.data && (
        <p role="status" className="rounded-xl bg-success/10 p-3 text-sm text-success">
          Akun {hasil.data.name} ({hasil.data.email}) berhasil dibuat.
          {hasil.data.mustChangePassword &&
            ' Pengguna akan diminta mengganti sandi saat pertama login.'}
        </p>
      )}

      <p className="text-sm text-muted-foreground">{LEGEND_WAJIB}</p>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField label="Nama" name="name" errors={hasil?.errors} required>
          <Input
            id="name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
          <p className="text-sm text-muted-foreground">Nama lengkap orang yang memakai akun ini.</p>
        </FormField>

        <FormField label="Email" name="email" errors={hasil?.errors} required>
          <Input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p className="text-sm text-muted-foreground">Alamat email untuk masuk ke sistem.</p>
        </FormField>

        <FormField label="Kata sandi sementara" name="password" errors={hasil?.errors} required>
          <Input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
            value={sandi}
            onChange={(e) => setSandi(e.target.value)}
          />
          <p className="text-sm text-muted-foreground">
            Minimal 8 karakter. Sandi ini hanya dipakai sementara.
          </p>
        </FormField>

        <FormField label="Peran" name="role" errors={hasil?.errors} required>
          <NativeSelect
            id="role"
            name="role"
            required
            value={peranTerpilih}
            onChange={(e) => {
              setPeranTerpilih(e.target.value)
              setUnitTerpilih('')
            }}
          >
            <option value="">— Pilih peran —</option>
            {peran.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </NativeSelect>
          <p className="text-sm text-muted-foreground">Menentukan halaman dan hak akses pengguna.</p>
        </FormField>

        {peranAktif?.butuhUnit && (
          <FormField label="Unit" name="unitId" errors={hasil?.errors} required>
            <NativeSelect
              id="unitId"
              name="unitId"
              required
              value={unitTerpilih}
              onChange={(e) => setUnitTerpilih(e.target.value)}
            >
              <option value="">— Pilih unit —</option>
              {peranAktif.opsiUnit.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </NativeSelect>
            <p className="text-sm text-muted-foreground">
              Unit organisasi tempat pengguna ini terdaftar.
            </p>
          </FormField>
        )}
      </div>

      <p className="text-sm text-muted-foreground">Akun panitia Safari dibuat di sini lalu ditautkan di modul Safari; akun delegasi dibuat dari modul Safari.</p>
      <Button type="submit" disabled={pending} className="w-full md:w-auto">
        {pending ? 'Menyimpan…' : 'Buat Akun'}
      </Button>
    </form>
  )
}
