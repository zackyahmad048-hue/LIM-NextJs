// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

beforeEach(() => {
  vi.resetModules()
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  vi.unstubAllGlobals()
})

async function mountAlamat(props: Record<string, unknown> = {}) {
  const { AlamatBerjenjang } = await import('./alamat-berjenjang')
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<AlamatBerjenjang {...props} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('AlamatBerjenjang', () => {
  it('menampilkan dropdown berjenjang saat API wilayah tersedia', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        json: async () => ({ data: [{ id: '32', name: 'Jawa Barat' }] }),
      })),
    )

    const { container, root } = await mountAlamat()

    expect(container.textContent).toContain('Jawa Barat')
    expect(container.querySelector('select[name="kabupatenKota"]')).toBeTruthy()
    expect(container.querySelector('input[name="kabupatenKota"]')).toBeNull()

    await act(async () => root.unmount())
  })

  it('beralih ke input teks manual dan menampilkan pesan saat fetch gagal', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('offline')
      }),
    )

    const { container, root } = await mountAlamat()

    expect(container.textContent).toContain('Daftar wilayah gagal dimuat')
    expect(container.querySelector('input[name="kabupatenKota"]')).toBeTruthy()
    expect(container.querySelector('input[name="kecamatan"]')).toBeTruthy()
    expect(container.querySelector('input[name="desaKelurahan"]')).toBeTruthy()

    await act(async () => root.unmount())
  })

  it('menampilkan nilai lama saat baris lama diedit', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        json: async () => ({ data: [{ id: '32', name: 'Jawa Barat' }] }),
      })),
    )

    const { container, root } = await mountAlamat({
      defaultKabupatenKota: 'Kota Bandung',
      defaultKecamatan: 'Sukasari',
      defaultDesaKelurahan: 'Sukarasa',
    })

    const kabupaten = container.querySelector('input[name="kabupatenKota"]') as HTMLInputElement
    expect(kabupaten.value).toBe('Kota Bandung')
    expect((container.querySelector('input[name="desaKelurahan"]') as HTMLInputElement).value).toBe('Sukarasa')

    await act(async () => root.unmount())
  })
})
