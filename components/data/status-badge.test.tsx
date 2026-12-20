// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { StatusBadge, type StatusBadgeVariant } from './status-badge'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mount(variant: StatusBadgeVariant = 'neutral', className?: string) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<StatusBadge label="Terkirim" variant={variant} className={className} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('StatusBadge', () => {
  it('membungkus ReUI Badge: teks 14px, pill, dan label tampil', async () => {
    const { container, root } = await mount('success')
    const badge = container.querySelector('[data-slot="badge"]')!
    expect(badge.textContent).toBe('Terkirim')
    expect(badge.className).toContain('text-sm')
    expect(badge.className).toContain('rounded-full')
    expect(badge.className).toContain('bg-success')
    await act(async () => root.unmount())
  })

  it('memetakan varian danger ke destructive dan muted ke latar muted', async () => {
    const danger = await mount('danger')
    expect(danger.container.querySelector('[data-slot="badge"]')!.className).toContain('bg-destructive')
    await act(async () => danger.root.unmount())

    const muted = await mount('muted', 'extra-kelas')
    const badge = muted.container.querySelector('[data-slot="badge"]')!
    expect(badge.className).toContain('bg-muted')
    expect(badge.className).toContain('extra-kelas')
    await act(async () => muted.root.unmount())
  })
})
