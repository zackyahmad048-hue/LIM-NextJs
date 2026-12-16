import { describe, it, expect, beforeEach, vi } from 'vitest'
import { proxy } from './proxy'
import type { NextRequest } from 'next/server'

const { getSessionMock } = vi.hoisted(() => ({ getSessionMock: vi.fn() }))
vi.mock('@/lib/auth', () => ({
  auth: { api: { getSession: getSessionMock } },
}))

function request(pathname: string) {
  return {
    nextUrl: new URL(`http://localhost:3000${pathname}`),
    url: `http://localhost:3000${pathname}`,
    headers: new Headers(),
  } as unknown as NextRequest
}

describe('proxy redirect wajib ganti sandi (ADR-019)', () => {
  beforeEach(() => {
    getSessionMock.mockReset()
  })

  it('flag aktif -> semua /dashboard/** diarahkan ke /dashboard/ganti-sandi', async () => {
    getSessionMock.mockResolvedValue({ user: { id: 'u1', role: 'DELEGASI_SAFARI_DAERAH', mustChangePassword: true } })
    const r = await proxy(request('/dashboard/safari/delegasi'))
    expect(r.status).toBe(307)
    expect(r.headers.get('location')).toContain('/dashboard/ganti-sandi')
  })

  it('halaman ganti sandi sendiri tidak diarahkan ulang', async () => {
    getSessionMock.mockResolvedValue({ user: { id: 'u1', role: 'DELEGASI_SAFARI_DAERAH', mustChangePassword: true } })
    const r = await proxy(request('/dashboard/ganti-sandi'))
    expect(r.headers.get('location')).toBeNull()
  })

  it('tanpa flag, dashboard lewat tanpa redirect', async () => {
    getSessionMock.mockResolvedValue({ user: { id: 'u2', role: 'OWNER', mustChangePassword: false } })
    const r = await proxy(request('/dashboard'))
    expect(r.headers.get('location')).toBeNull()
  })
})
