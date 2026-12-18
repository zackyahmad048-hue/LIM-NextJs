// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mountAksesoris(props: Record<string, unknown> = {}) {
  const { Accordion, AccordionItem, AccordionTrigger, AccordionContent } = await import('./accordion')
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(
      <Accordion multiple defaultValue={['satu']} {...props}>
        <AccordionItem value="satu">
          <AccordionTrigger>Seksi satu</AccordionTrigger>
          <AccordionContent>Isi satu</AccordionContent>
        </AccordionItem>
        <AccordionItem value="dua">
          <AccordionTrigger>Seksi dua</AccordionTrigger>
          <AccordionContent>Isi dua</AccordionContent>
        </AccordionItem>
      </Accordion>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  const tombol = Array.from(container.querySelectorAll('button')) as HTMLButtonElement[]
  return { container, root, tombol }
}

describe('Accordion (Base UI)', () => {
  it('header berupa button asli dan aria-expanded mengikuti keadaan buka', async () => {
    const { root, tombol } = await mountAksesoris()
    expect(tombol).toHaveLength(2)
    expect(tombol[0]!.tagName).toBe('BUTTON')
    expect(tombol[0]!.getAttribute('aria-expanded')).toBe('true')
    expect(tombol[1]!.getAttribute('aria-expanded')).toBe('false')
    await act(async () => root.unmount())
  })

  // jsdom tidak mengubah keydown Enter/Space menjadi click, jadi aktivasi diuji
  // lewat click. Pada button asli, Enter dan Space menghasilkan click yang sama.
  it('mengaktivasi header membuka item, aktivasi kedua menutupnya', async () => {
    const { root, tombol } = await mountAksesoris({ defaultValue: [] })
    await act(async () => {
      tombol[0]!.click()
    })
    expect(tombol[0]!.getAttribute('aria-expanded')).toBe('true')
    await act(async () => {
      tombol[0]!.click()
    })
    expect(tombol[0]!.getAttribute('aria-expanded')).toBe('false')
    await act(async () => root.unmount())
  })

  it('tipe multiple: membuka satu tidak menutup yang lain', async () => {
    const { root, tombol } = await mountAksesoris()
    await act(async () => {
      tombol[1]!.click()
    })
    expect(tombol[0]!.getAttribute('aria-expanded')).toBe('true')
    expect(tombol[1]!.getAttribute('aria-expanded')).toBe('true')
    await act(async () => root.unmount())
  })

  it('tidak memakai roving focus: semua header tetap bisa di-Tab', async () => {
    const { tombol } = await mountAksesoris()
    // Roving focus akan membuat hanya satu header yang tabIndex 0.
    expect(tombol.every((t) => t.tabIndex === 0)).toBe(true)
  })
})
