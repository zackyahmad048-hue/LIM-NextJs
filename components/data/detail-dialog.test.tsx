// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(open = true, extra: Record<string, unknown> = {}) {
  const { DetailDialog } = await import('./detail-dialog')
  const onOpenChange = vi.fn()
  const onSebelumnya = vi.fn()
  const onBerikutnya = vi.fn()
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <DetailDialog
        open={open}
        onOpenChange={onOpenChange}
        title="Jurnal Ahmad Fauzi, 14 Ramadan 1448"
        description="Panitia SD-03 Surabaya"
        status={<span>Terkirim</span>}
        meta={[{ label: 'Pengirim', value: 'Ahmad Fauzi' }]}
        actions={<button type="button">Perbaiki</button>}
        navigation={{ posisi: 3, total: 47, onSebelumnya, onBerikutnya }}
        {...extra}
      >
        <div>Isi jurnal</div>
      </DetailDialog>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root, onOpenChange, onSebelumnya, onBerikutnya }
}

describe('DetailDialog', () => {
  it('menampilkan judul, status, meta, dan isi saat terbuka', async () => {
    const { root } = await mount()
    expect(document.body.textContent).toContain('Jurnal Ahmad Fauzi, 14 Ramadan 1448')
    expect(document.body.textContent).toContain('Terkirim')
    expect(document.body.textContent).toContain('Pengirim')
    expect(document.body.textContent).toContain('Isi jurnal')
    await act(async () => root.unmount())
  })

  it('tidak merender apa pun saat tertutup', async () => {
    const { root } = await mount(false)
    expect(document.body.textContent).not.toContain('Jurnal Ahmad Fauzi')
    await act(async () => root.unmount())
  })

  it('tombol tutup bernama "Tutup", bukan "Close"', async () => {
    const { root } = await mount()
    const tombolTutup = document.querySelector('[data-slot="dialog-close"]')
    expect(tombolTutup?.textContent).toBe('Tutup')
    await act(async () => root.unmount())
  })

  it('tombol tutup memanggil onOpenChange(false)', async () => {
    const { root, onOpenChange } = await mount()
    const tombolTutup = document.querySelector('[data-slot="dialog-close"]') as HTMLButtonElement
    expect(tombolTutup).toBeTruthy()
    await act(async () => {
      tombolTutup.click()
    })
    // Base UI mengirim argumen kedua (rincian kejadian); yang dicek argumen pertama.
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(false)
    await act(async () => root.unmount())
  })

  it('navigasi sebelumnya/berikutnya aktif di tengah daftar', async () => {
    const { root, onSebelumnya, onBerikutnya } = await mount()
    const tombol = Array.from(document.querySelectorAll('button')).filter((b) =>
      /Sebelumnya|Berikutnya/.test(b.textContent ?? ''),
    ) as HTMLButtonElement[]
    expect(tombol).toHaveLength(2)
    expect(tombol.every((t) => !t.disabled)).toBe(true)
    await act(async () => {
      tombol[0]!.click()
      tombol[1]!.click()
    })
    expect(onSebelumnya).toHaveBeenCalled()
    expect(onBerikutnya).toHaveBeenCalled()
    await act(async () => root.unmount())
  })

  it('navigasi mati di ujung daftar', async () => {
    const { root } = await mount(true, {
      navigation: { posisi: 1, total: 1, onSebelumnya: vi.fn(), onBerikutnya: vi.fn() },
    })
    const tombol = Array.from(document.querySelectorAll('button')).filter((b) =>
      /Sebelumnya|Berikutnya/.test(b.textContent ?? ''),
    ) as HTMLButtonElement[]
    expect(tombol.every((t) => t.disabled)).toBe(true)
    expect(document.body.textContent).toContain('1 dari 1')
    await act(async () => root.unmount())
  })

  it('tanpa meta, tidak ada blok info pengirim', async () => {
    const { root } = await mount(true, { meta: undefined })
    expect(document.querySelector('dl')).toBeNull()
    await act(async () => root.unmount())
  })

  it('footer aksi punya safe-area bottom padding dan tombol tutup 44px', async () => {
    const { root } = await mount()
    const close = document.querySelector('[data-slot="dialog-close"]') as HTMLElement
    expect(close.className).toContain('size-11')
    const footer = document.querySelector('[data-slot="dialog-content"] .sticky.bottom-0') as HTMLElement
    expect(footer).toBeTruthy()
    expect(footer.className).toContain('env(safe-area-inset-bottom)')
    await act(async () => root.unmount())
  })

  it('tanpa aksi: padding bawah sheet pakai safe-area (bukan pb-0)', async () => {
    const { root } = await mount(true, { actions: undefined, navigation: undefined })
    const content = document.querySelector('[data-slot="dialog-content"]') as HTMLElement
    const tokens = content.className.split(/\s+/)
    expect(tokens).toContain('pb-[calc(1.25rem+env(safe-area-inset-bottom))]')
    expect(tokens).not.toContain('pb-0')
    await act(async () => root.unmount())
  })

  it('dengan aksi: sheet mobile pb-0 agar footer sticky menempel ke tepi bawah', async () => {
    const { root } = await mount()
    const content = document.querySelector('[data-slot="dialog-content"]') as HTMLElement
    const tokens = content.className.split(/\s+/)
    expect(tokens).toContain('pb-0')
    expect(tokens).not.toContain('pb-[calc(1.25rem+env(safe-area-inset-bottom))]')
    // footer aksi tetap membawa safe-area sendiri
    const footer = content.querySelector('.sticky.bottom-0') as HTMLElement
    expect(footer.className).toContain('env(safe-area-inset-bottom)')
    await act(async () => root.unmount())
  })

  it('fokus kembali ke pemicu saat dialog ditutup', async () => {
    const { DetailDialog } = await import('./detail-dialog')
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root: Root = createRoot(container)
    function Harness() {
      const [open, setOpen] = React.useState(false)
      return (
        <>
          <button type="button" id="pemicu" onClick={() => setOpen(true)}>Buka</button>
          <DetailDialog open={open} onOpenChange={setOpen} title="Judul">
            <div>Isi</div>
          </DetailDialog>
        </>
      )
    }
    await act(async () => {
      root.render(<Harness />)
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    const pemicu = container.querySelector('#pemicu') as HTMLButtonElement
    pemicu.focus()
    await act(async () => { pemicu.click(); await new Promise((r) => setTimeout(r, 0)) })
    const close = document.querySelector('[data-slot="dialog-close"]') as HTMLButtonElement
    await act(async () => { close.click(); await new Promise((r) => setTimeout(r, 0)) })
    expect(document.activeElement).toBe(pemicu)
    await act(async () => root.unmount())
  })
})
