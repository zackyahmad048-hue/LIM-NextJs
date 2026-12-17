import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ambilWilayah } from './wilayah'

beforeEach(() => {
  vi.unstubAllGlobals()
})

describe('ambilWilayah', () => {
  it('mengembalikan daftar nama wilayah dari API', async () => {
    const fetchMock = vi.fn<(input: unknown) => Promise<{ ok: boolean; json: () => Promise<unknown> }>>(
      async () => ({
        ok: true,
        json: async () => ({ data: [{ id: '32', name: 'Jawa Barat' }, { id: '33', name: 'Jawa Tengah' }] }),
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const daftar = await ambilWilayah('provinces.json')

    expect(daftar).toEqual([
      { id: '32', name: 'Jawa Barat' },
      { id: '33', name: 'Jawa Tengah' },
    ])
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('memakai cache per sesi untuk url yang sama', async () => {
    const fetchMock = vi.fn<(input: unknown) => Promise<{ ok: boolean; json: () => Promise<unknown> }>>(
      async () => ({
        ok: true,
        json: async () => ({ data: [{ id: '32', name: 'Jawa Barat' }] }),
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    await ambilWilayah('regencies/32.json')
    await ambilWilayah('regencies/32.json')

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('mengembalikan null saat fetch gagal (fallback input manual)', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => {
      throw new Error('offline')
    }))

    expect(await ambilWilayah('districts/32.01.json')).toBeNull()
  })

  it('mengembalikan null saat server menolak', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, json: async () => ({}) })))

    expect(await ambilWilayah('districts/32.01.json')).toBeNull()
  })

  it('memakai host yang di whitelist', async () => {
    const fetchMock = vi.fn<(input: unknown) => Promise<{ ok: boolean; json: () => Promise<unknown> }>>(
      async () => ({ ok: true, json: async () => ({ data: [] }) }),
    )
    vi.stubGlobal('fetch', fetchMock)

    await ambilWilayah('provinces-host.json')

    const url = new URL(String(fetchMock.mock.calls[0][0]))
    expect(url.hostname).toBe('www.emsifa.com')
  })
})
