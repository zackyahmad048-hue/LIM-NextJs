import { describe, it, expect } from 'vitest'
import { konversiKonflikUnit } from './user.repository'

describe('konversiKonflikUnit (P2002 -> ApiError CONFLICT)', () => {
  it('unit terpakai -> pesan bahasa sehari-hari', () => {
    const error = konversiKonflikUnit({ code: 'P2002', meta: { target: ['unitId'] } })

    expect(error?.code).toBe('CONFLICT')
    expect(error?.status).toBe(409)
    expect(error?.message).toBe('Unit ini sudah dipakai akun lain. Pilih unit yang berbeda.')
  })

  it('duplikat lain -> null (tidak diterjemahkan)', () => {
    expect(konversiKonflikUnit({ code: 'P2002', meta: { target: ['email'] } })).toBeNull()
  })

  it('error lain -> null', () => {
    expect(konversiKonflikUnit(new Error('boom'))).toBeNull()
  })
})
