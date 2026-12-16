import { describe, it, expect } from 'vitest'
import { konversiDuplikat } from './prisma-delegasi.repository'

describe('konversiDuplikat (P2002 -> ApiError CONFLICT)', () => {
  it('email user duplikat -> CONFLICT Email sudah terdaftar', () => {
    const e = konversiDuplikat({ code: 'P2002', meta: { target: 'User_email_key' } })
    expect(e).toMatchObject({ code: 'CONFLICT', message: 'Email sudah terdaftar' })
  })

  it('delegasi aktif duplikat (unique parsial userId) -> CONFLICT Akun sudah menjadi delegasi', () => {
    const e = konversiDuplikat({ code: 'P2002', meta: { target: 'DelegasiSafari_userId_aktif_key' } })
    expect(e).toMatchObject({ code: 'CONFLICT', message: 'Akun sudah menjadi delegasi' })
  })

  it('bukan P2002 -> null', () => {
    expect(konversiDuplikat(new Error('lain'))).toBeNull()
    expect(konversiDuplikat({ code: 'P2025' })).toBeNull()
  })
})
