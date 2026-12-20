// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { StatCard } from './stat-card'

describe('StatCard', () => {
  it('kartu memakai radius kartu dan label ber-height seragam agar nilai sejajar', () => {
    const html = renderToStaticMarkup(<StatCard title="Panitia Safari Daerah" value={3} />)
    const container = document.createElement('div')
    container.innerHTML = html
    const card = container.querySelector('[data-slot="card"]')
    const label = container.querySelector('p')
    expect(card?.className).toContain('rounded-xl')
    expect(card?.className).toContain('shadow-sm')
    expect(label?.className).toContain('min-h-10')
    expect(label?.className).toContain('text-sm')
  })
})
