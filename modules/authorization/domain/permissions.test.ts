import { describe, it, expect } from 'vitest'
import { isOwner, isPanitiaManager } from './permissions'

describe('isPanitiaManager (ADR-018 PR-3 koreksi)', () => {
  it('OWNER, ADMIN_SEKRETARIAT, dan ADMIN_BIDANG_SAFARI diterima', () => {
    expect(isPanitiaManager('OWNER')).toBe(true)
    expect(isPanitiaManager('ADMIN_SEKRETARIAT')).toBe(true)
    expect(isPanitiaManager('ADMIN_BIDANG_SAFARI')).toBe(true)
  })

  it('CONTENT_MANAGER dan TIM_WAJIB_KHIDMAH ditolak (bukan pengelola panitia)', () => {
    expect(isPanitiaManager('CONTENT_MANAGER')).toBe(false)
    expect(isPanitiaManager('TIM_WAJIB_KHIDMAH')).toBe(false)
  })

  it('role wilayah/panitia biasa ditolak', () => {
    expect(isPanitiaManager('PW')).toBe(false)
    expect(isPanitiaManager('PC')).toBe(false)
    expect(isPanitiaManager('PANITIA_SAFARI_DAERAH')).toBe(false)
  })
})

describe('isOwner (ADR-018 PR-3 koreksi)', () => {
  it('hanya OWNER yang diterima', () => {
    expect(isOwner('OWNER')).toBe(true)
    expect(isOwner('ADMIN_SEKRETARIAT')).toBe(false)
    expect(isOwner('ADMIN_BIDANG_SAFARI')).toBe(false)
    expect(isOwner('CONTENT_MANAGER')).toBe(false)
    expect(isOwner('TIM_WAJIB_KHIDMAH')).toBe(false)
  })
})
