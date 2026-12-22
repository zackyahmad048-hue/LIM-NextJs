// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { Input } from './input'

beforeEach(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  document.body.innerHTML = ''
})

async function mountInput() {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root: Root = createRoot(container)
  await act(async () => {
    root.render(<Input name="email" placeholder="Email" />)
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { container, root }
}

describe('Input target sentuh mobile/tablet', () => {
  it('tinggi minimal 44px, teks 16px, dan radius token di mobile/tablet; rapat di lg ke atas', async () => {
    const { container, root } = await mountInput()
    const input = container.querySelector('input')!
    expect(input.className).toContain('min-h-11')
    expect(input.className).toContain('text-base')
    expect(input.className).toContain('rounded-xl')
    expect(input.className).not.toContain('rounded-3xl')
    expect(input.className).toContain('lg:min-h-9')
    expect(input.className).toContain('lg:text-sm')
    await act(async () => root.unmount())
  })
})
