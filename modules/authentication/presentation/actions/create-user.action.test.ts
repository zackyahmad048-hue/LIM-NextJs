import { describe, it, expect, beforeEach, vi } from 'vitest'

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  runWithSessionTenant: vi.fn(async (_s: unknown, fn: () => Promise<unknown>) => fn()),
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('@/modules/authentication/application/create-user', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/modules/authentication/application/create-user')>()
  return { ...actual, createUserAccount: vi.fn() }
})
vi.mock('@/modules/kepengurusan/infrastructure/prisma-unit.repository', () => ({
  PrismaUnitRepository: class {
    list = vi.fn().mockResolvedValue([])
  },
}))

import { createUserAction } from './create-user.action'
import { createUserAccount } from '@/modules/authentication/application/create-user'
import { getSession } from '@/lib/auth'

function form(isian: Record<string, string>) {
  const fd = new FormData()
  for (const [key, value] of Object.entries(isian)) fd.append(key, value)
  return fd
}

const dasar = {
  name: 'Ahmad Fauzi',
  email: 'ahmad@contoh.test',
  password: 'sandi-kuat-123',
}

describe('createUserAction', () => {
  beforeEach(() => {
    vi.mocked(getSession).mockReset().mockResolvedValue({
      user: { id: 'u1', role: 'OWNER' },
    } as never)
    vi.mocked(createUserAccount).mockReset().mockResolvedValue({ id: 'u2' } as never)
  })

  it('peran organisasi -> tipe akun ORGANIZATIONAL, unit wajib ada', async () => {
    const hasil = await createUserAction(
      form({ ...dasar, role: 'PW', unitId: 'clx000000000000000000000002' })
    )

    expect(hasil.success).toBe(true)
    expect(vi.mocked(createUserAccount).mock.calls[0][0]).toMatchObject({
      role: 'PW',
      accountType: 'ORGANIZATIONAL',
      unitId: 'clx000000000000000000000002',
    })
  })

  it('peran biasa -> tipe akun PERSONAL dan unit diabaikan', async () => {
    await createUserAction(form({ ...dasar, role: 'GURU_BANTU', unitId: 'clx000000000000000000000002' }))

    const data = vi.mocked(createUserAccount).mock.calls[0][0]
    expect(data.accountType).toBe('PERSONAL')
    expect(data.unitId).toBeUndefined()
  })

  it('peran organisasi tanpa unit -> error bahasa sehari-hari', async () => {
    const hasil = await createUserAction(form({ ...dasar, role: 'PC' }))

    expect(hasil.success).toBe(false)
    expect(hasil.errors?.unitId).toEqual(['Pilih unit untuk peran ini.'])
    expect(vi.mocked(createUserAccount)).not.toHaveBeenCalled()
  })

  it('peran yang tidak dibuat lewat form ini ditolak di server', async () => {
    const hasil = await createUserAction(
      form({ ...dasar, role: 'PONDOK_INTERNAL', unitId: 'clx000000000000000000000002' })
    )

    expect(hasil.success).toBe(false)
    expect(hasil.errors?.role).toEqual(['Peran ini tidak bisa dibuat dari form ini.'])
    expect(vi.mocked(createUserAccount)).not.toHaveBeenCalled()
  })

  it('akun buatan admin wajib ganti sandi saat pertama login', async () => {
    await createUserAction(form({ ...dasar, role: 'GURU_BANTU' }))

    expect(vi.mocked(createUserAccount).mock.calls[0][1]).toEqual({ mustChangePassword: true })
  })

  it('pesan sukses menyebut nama dan email', async () => {
    const hasil = await createUserAction(form({ ...dasar, role: 'GURU_BANTU' }))

    expect(hasil.data).toEqual({
      id: 'u2',
      name: dasar.name,
      email: dasar.email,
      mustChangePassword: true,
    })
  })

  it('unit yang sudah dipakai akun lain dijelaskan dalam bahasa sehari-hari', async () => {
    const { ApiError } = await import('@/lib/api/errors')
    vi.mocked(createUserAccount).mockRejectedValue(
      new ApiError('CONFLICT', 'Unit ini sudah dipakai akun lain. Pilih unit yang berbeda.', 409)
    )

    const hasil = await createUserAction(form({ ...dasar, role: 'PW', unitId: 'clx000000000000000000000002' }))

    expect(hasil.success).toBe(false)
    expect(hasil.error).toBe('Unit ini sudah dipakai akun lain. Pilih unit yang berbeda.')
  })
})
