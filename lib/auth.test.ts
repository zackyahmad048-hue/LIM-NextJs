import { describe, it, expect } from 'vitest'
import { auth } from '@/lib/auth'

describe('konfigurasi Better Auth', () => {
  it('menonaktifkan pendaftaran mandiri: akun hanya dibuat server-side', () => {
    expect(auth.options.emailAndPassword?.disableSignUp).toBe(true)
  })
})
