import { describe, expect, it } from 'vitest'
import { parseFilterJurnal, queryStringJurnal, rentangRoster } from './list-jurnal-safari.query'

describe('parseFilterJurnal', () => {
  it('tanggal yyyy-mm-dd menjadi tengah malam UTC', () => {
    const filter = parseFilterJurnal({ dari: '2026-02-20', sampai: '2026-03-01' })
    expect(filter.dari?.toISOString()).toBe('2026-02-20T00:00:00.000Z')
    expect(filter.sampai?.toISOString()).toBe('2026-03-01T00:00:00.000Z')
  })

  it('format tanggal tidak valid diabaikan', () => {
    expect(parseFilterJurnal({ dari: '20-02-2026' }).dari).toBeUndefined()
  })

  it('halaman minimal 1 dan filter delegasi/panitia diteruskan', () => {
    const filter = parseFilterJurnal({ page: '0', delegasi: 'd1', panitia: 'p1' })
    expect(filter.page).toBe(1)
    expect(filter.delegasiId).toBe('d1')
    expect(filter.panitiaSafariDaerahId).toBe('p1')
  })
})

describe('queryStringJurnal', () => {
  it('mempertahankan filter lain saat halaman diganti', () => {
    const qs = queryStringJurnal({ dari: '2026-02-20', page: '2' }, { page: '3' })
    expect(qs).toContain('dari=2026-02-20')
    expect(qs).toContain('page=3')
    expect(qs).not.toContain('page=2')
  })

  it('kunci non-filter (tab, edit, jurnal) ikut dibawa', () => {
    const qs = queryStringJurnal(
      { dari: '2026-02-20', tab: 'senarai', delegasi: 'd1' },
      { edit: 'j9' },
    )
    expect(qs).toContain('dari=2026-02-20')
    expect(qs).toContain('tab=senarai')
    expect(qs).toContain('delegasi=d1')
    expect(qs).toContain('edit=j9')
  })

  it('override menimpa kunci non-filter yang sudah ada', () => {
    const qs = queryStringJurnal({ jurnal: 'lama', tab: 'roster' }, { edit: 'baru' })
    expect(qs).toContain('jurnal=lama')
    expect(qs).toContain('edit=baru')
    expect(qs).toContain('tab=roster')
  })

  it('nilai kosong tidak ditulis', () => {
    const qs = queryStringJurnal({ dari: '2026-02-20', edit: '' })
    expect(qs).toContain('dari=2026-02-20')
    expect(qs).not.toContain('edit')
  })
})

describe('rentangRoster', () => {
  it('kolom roster hanya tanggal dalam rentang Ramadan yang sah', () => {
    const range = rentangRoster()
    expect(range.tanggal.length).toBeGreaterThan(0)
    for (const t of range.tanggal) {
      expect(t.getTime()).toBeGreaterThanOrEqual(range.dari.getTime())
      expect(t.getTime()).toBeLessThanOrEqual(range.sampai.getTime())
    }
  })

  it('filter tanggal dipotong dengan rentang Ramadan', () => {
    const range = rentangRoster(new Date(Date.UTC(2026, 1, 25)), new Date(Date.UTC(2026, 1, 28)))
    expect(range.tanggal).toHaveLength(4)
  })
})
