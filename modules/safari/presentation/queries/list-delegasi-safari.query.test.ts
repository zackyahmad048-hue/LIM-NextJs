// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/modules/safari/infrastructure/prisma-delegasi.repository', () => ({
  PrismaDelegasiRepository: class {},
}))
vi.mock('@/modules/safari/application/delegasi-safari', () => ({
  listDelegasiSafari: vi.fn(),
}))

import { listDelegasiSafari } from '@/modules/safari/application/delegasi-safari'
import {
  DELEGASI_PER_HALAMAN,
  listDelegasiSafariPage,
  parseFilterDelegasi,
  queryStringFilterDelegasi,
} from './list-delegasi-safari.query'

describe('parseFilterDelegasi', () => {
  it('nilai valid diteruskan apa adanya', () => {
    const f = parseFilterDelegasi({ q: 'ahmad', panitia: 'p1', jenisPondok: 'INDUK', status: 'aktif', page: '3' })
    expect(f).toEqual({ q: 'ahmad', panitia: 'p1', jenisPondok: 'INDUK', status: 'aktif', page: 3 })
  })

  it('tanpa params -> default semua/1', () => {
    expect(parseFilterDelegasi()).toEqual({ status: 'semua', page: 1 })
    expect(parseFilterDelegasi({})).toEqual({ status: 'semua', page: 1 })
  })

  it('q kosong / spasi dianggap tidak diisi', () => {
    expect(parseFilterDelegasi({ q: '   ' }).q).toBeUndefined()
    expect(parseFilterDelegasi({ q: '' }).q).toBeUndefined()
  })

  it('nilai tak valid diabaikan, bukan melempar', () => {
    expect(parseFilterDelegasi({ jenisPondok: 'SALAH', status: 'MUNGKIN', page: 'abc' })).toEqual({ status: 'semua', page: 1 })
    expect(parseFilterDelegasi({ page: '0' }).page).toBe(1)
    expect(parseFilterDelegasi({ page: '-2' }).page).toBe(1)
  })

  it('array (param ganda) tidak crash', () => {
    const f = parseFilterDelegasi({ q: ['a', 'b'] })
    expect(f.q).toBeUndefined()
  })

  it('page besar tetap diterima', () => {
    expect(parseFilterDelegasi({ page: '99' }).page).toBe(99)
  })
})

describe('queryStringFilterDelegasi', () => {
  it('hanya parameter aktif yang ditulis', () => {
    const qs = queryStringFilterDelegasi({ q: 'ahmad', status: 'aktif', page: 2 })
    expect(qs).toContain('q=ahmad')
    expect(qs).toContain('status=aktif')
    expect(qs).toContain('page=2')
  })

  it('status semua dan page 1 tidak ditulis', () => {
    const qs = queryStringFilterDelegasi({ status: 'semua', page: 1 })
    expect(qs).toBe('')
  })

  it('override menimpa filter lama', () => {
    const qs = queryStringFilterDelegasi({ q: 'lama', page: 1 }, { q: 'baru', page: 3 })
    expect(qs).toContain('q=baru')
    expect(qs).toContain('page=3')
    expect(qs).not.toContain('lama')
  })
})

describe('listDelegasiSafariPage', () => {
  beforeEach(() => {
    vi.mocked(listDelegasiSafari).mockReset()
  })

  it('meneruskan filter ke use case dengan default halaman 20', async () => {
    vi.mocked(listDelegasiSafari).mockResolvedValue({ rows: [], total: 0 })
    await listDelegasiSafariPage({ q: 'ahmad', panitia: 'p1', jenisPondok: 'UNIT', status: 'nonaktif', page: 2 })
    expect(listDelegasiSafari).toHaveBeenCalledWith(
      expect.anything(),
      {
        q: 'ahmad',
        panitiaSafariDaerahId: 'p1',
        jenisPondok: 'UNIT',
        status: 'nonaktif',
        page: 2,
        limit: DELEGASI_PER_HALAMAN,
      },
    )
  })

  it('tanpa filter -> status semua, halaman 1, limit default', async () => {
    vi.mocked(listDelegasiSafari).mockResolvedValue({ rows: [], total: 0 })
    await listDelegasiSafariPage()
    expect(listDelegasiSafari).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ status: 'semua', page: 1, limit: DELEGASI_PER_HALAMAN }),
    )
  })

  it('limit eksplisit (jurnal 200) dihormati', async () => {
    vi.mocked(listDelegasiSafari).mockResolvedValue({ rows: [], total: 0 })
    await listDelegasiSafariPage({ page: 1, limit: 200 })
    expect(listDelegasiSafari).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ limit: 200 }))
  })
})