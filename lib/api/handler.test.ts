import { describe, it, expect, beforeEach, vi } from 'vitest'

const requireAuthMock = vi.hoisted(() => vi.fn())
const authenticateMock = vi.hoisted(() => vi.fn())

vi.mock('./auth', () => ({
  requireAuth: requireAuthMock,
  authenticateRequest: authenticateMock,
}))
vi.mock('./rate-limit', () => ({
  enforceRateLimit: vi.fn().mockResolvedValue(undefined),
  getClientIp: () => '127.0.0.1',
}))
vi.mock('./cors', () => ({
  withCors: (res: Response) => res,
  preflight: () => new Response(null, { status: 204 }),
}))
vi.mock('./idempotency', () => ({
  getIdempotencyKey: () => null,
  beginIdempotent: vi.fn(),
  completeIdempotent: vi.fn(),
  abortIdempotent: vi.fn(),
}))
vi.mock('@/lib/tenant', () => ({
  runWithTenantContext: async (_ctx: unknown, fn: () => Promise<unknown>) => fn(),
  tenantContextFromSubject: () => ({}),
}))

import { createApiHandler, jsonOk } from './handler'

function principal(overrides: Record<string, unknown> = {}) {
  return { subject: { userId: 'u1' }, method: 'session', ...overrides } as never
}

function request() {
  return new Request('http://localhost/api/v1/safari/delegasi', { method: 'GET' })
}

describe('createApiHandler gate wajib ganti sandi (ADR-019)', () => {
  const handlerFn = vi.fn(async () => jsonOk({ ok: true }, 'req-test'))

  beforeEach(() => {
    handlerFn.mockClear()
    requireAuthMock.mockReset()
    authenticateMock.mockReset()
  })

  it('mustChangePassword=true -> 403 PASSWORD_CHANGE_REQUIRED, handler tidak dipanggil', async () => {
    requireAuthMock.mockResolvedValue(principal({ mustChangePassword: true }))
    const route = createApiHandler({ auth: 'required' }, handlerFn)
    const res = await route(request())
    expect(res.status).toBe(403)
    const body = await res.json()
    expect(body).toMatchObject({ success: false, code: 'PASSWORD_CHANGE_REQUIRED' })
    expect(handlerFn).not.toHaveBeenCalled()
  })

  it('tanpa flag -> handler jalan normal', async () => {
    requireAuthMock.mockResolvedValue(principal({ mustChangePassword: false }))
    const route = createApiHandler({ auth: 'required' }, handlerFn)
    const res = await route(request())
    expect(res.status).toBe(200)
    expect(handlerFn).toHaveBeenCalledOnce()
  })

  it('principal api-key (tanpa flag) -> tidak terhalang', async () => {
    requireAuthMock.mockResolvedValue(principal({ method: 'api-key', apiKeyId: 'k1' }))
    const route = createApiHandler({ auth: 'required' }, handlerFn)
    const res = await route(request())
    expect(res.status).toBe(200)
    expect(handlerFn).toHaveBeenCalledOnce()
  })

  it('route publik tanpa sesi -> tidak terhalang', async () => {
    authenticateMock.mockResolvedValue(null)
    const route = createApiHandler({ auth: 'public' }, handlerFn)
    const res = await route(request())
    expect(res.status).toBe(200)
    expect(handlerFn).toHaveBeenCalledOnce()
  })
})
