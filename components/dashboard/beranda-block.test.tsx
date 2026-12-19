// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

const refresh = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh }) }))

import { BerandaBlockErrorBoundary } from './beranda-block'

beforeEach(() => {
  refresh.mockReset()
  vi.spyOn(console, 'error').mockImplementation(() => {})
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
  vi.restoreAllMocks()
})

function Jatuh(): React.ReactNode {
  throw new Error('uji: blok gagal')
}

describe('BerandaBlockErrorBoundary', () => {
  it('blok gagal tampil pesan ramah + Coba lagi; blok lain tetap tampil', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(
        <div>
          <BerandaBlockErrorBoundary>
            <Jatuh />
          </BerandaBlockErrorBoundary>
          <p>Blok lain tetap tampil</p>
        </div>,
      )
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(container.textContent).toContain('Bagian ini belum bisa dimuat.')
    expect(container.textContent).toContain('Coba lagi')
    expect(container.textContent).toContain('Blok lain tetap tampil')
    expect(container.textContent).not.toContain('uji: blok gagal')

    const tombol = Array.from(container.querySelectorAll('button')).find((b) => b.textContent?.includes('Coba lagi')) as HTMLButtonElement
    await act(async () => {
      tombol.click()
    })
    expect(refresh).toHaveBeenCalled()
    await act(async () => root.unmount())
  })

  it('blok sehat dirender apa adanya', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    await act(async () => {
      root.render(
        <BerandaBlockErrorBoundary>
          <p>Isi sehat</p>
        </BerandaBlockErrorBoundary>,
      )
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(container.textContent).toContain('Isi sehat')
    await act(async () => root.unmount())
  })
})
