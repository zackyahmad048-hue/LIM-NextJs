import { describe, expect, it } from 'vitest'
import { buttonVariants } from './button'

describe('buttonVariants target sentuh mobile/tablet', () => {
  it('default minimal 44px di mobile/tablet dan kembali rapat di lg ke atas', () => {
    const kelas = buttonVariants()
    expect(kelas).toContain('min-h-11')
    expect(kelas).toContain('min-w-11')
    expect(kelas).toContain('lg:min-h-0')
    expect(kelas).toContain('lg:min-w-0')
  })

  it('semua ukuran varian mewarisi target mobile dari base', () => {
    for (const size of ['xs', 'sm', 'default', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'] as const) {
      expect(buttonVariants({ size })).toContain('min-h-11')
    }
  })
})
