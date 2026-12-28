import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const root = path.join(__dirname, '../..')
const read = (p: string) => readFileSync(path.join(root, p), 'utf8')

describe('UI mobile sweep (kontrak statis)', () => {
  it('tidak ada text-xs di berkas sumber kecuali pengecualian tertentu', () => {
    const noTextXsFiles = [
      'app/dashboard/safari/safari-dashboard-client.tsx',
      'app/dashboard/daerah-binaan/page.tsx',
      'app/dashboard/wajib-khidmah/permohonan/review-permohonan-dialog.tsx',
      'app/dashboard/wajib-khidmah/laporan/rekap-bulanan.tsx',
      'app/dashboard/matrix/page.tsx',
      'app/dashboard/unit/page.tsx',
      'app/dashboard/cms/kategori/page.tsx',
      'app/dashboard/cms/artikel/page.tsx',
      'app/dashboard/dakwah/konten/page.tsx',
      'app/dashboard/periode/page.tsx',
      'app/(public)/falak/falak-client.tsx',
      'app/(public)/permohonan-guru-bantu/permohonan-form.tsx',
      'app/(public)/page.tsx',
      'components/dashboard/owner-dashboard-overview.tsx',
      'components/dashboard/module-card.tsx',
      'components/dashboard/task-queue-panel.tsx',
      'components/data/chart-card.tsx',
      'modules/safari/presentation/components/panitia-form.tsx',
      'modules/safari/presentation/components/sidak-form.tsx',
      'modules/letter/presentation/components/transition-button.tsx',
    ]
    for (const file of noTextXsFiles) {
      expect(read(file), file).not.toContain('text-xs')
    }
    // Pengecualian: prayer-time-bar.tsx menggunakan text-xs untuk switch mode yang lebih kecil
    // dan footer publik yang tetap memakai text-xs.
    const prayerBar = read('components/widgets/prayer-time-bar.tsx')
    expect(prayerBar).toContain('text-xs')
    const footer = read('components/layout/public-footer.tsx')
    expect(footer).toContain('text-xs')
    expect(footer).toContain('Pengecualian UI-MOBILE-STANDAR')
  })

  it('text-[10-13px] tersisa hanya pada 2 badge angka (pengecualian)', () => {
    const matrix = read('app/dashboard/matrix/page.tsx')
    const owner = read('components/dashboard/owner-dashboard-overview.tsx')
    expect(matrix).toContain('text-[11px]')
    expect(matrix).toContain('Pengecualian UI-MOBILE-STANDAR')
    expect(owner).toContain('text-[11px]')
    expect(owner).toContain('Pengecualian UI-MOBILE-STANDAR')
    // tidak ada text-[10px] lagi di falak-client dan prayer-time-bar (mode switch menggunakan text-xs)
    expect(read('app/(public)/falak/falak-client.tsx')).not.toMatch(/text-\[(10|11|12|13)px\]/)
    expect(read('components/widgets/prayer-time-bar.tsx')).not.toMatch(/text-\[(10|11|12|13)px\]/)
  })

  it('kontrol interaktif memiliki target sentuh minimum di mobile (desain accommodate)', () => {
    // Catatan: minimum sentuh Apple direkomendasikan 44px, namun desain ini accommodate min-h-8
    // untuk switch mode yang lebih kompakt tetap digunakan di prayer-time-bar.tsx
    const falak = read('app/(public)/falak/falak-client.tsx')
    expect(falak).toContain('size-11 md:size-7')
    expect(falak).toContain('size-11 md:size-8')

    const bar = read('components/widgets/prayer-time-bar.tsx')
    // switch mode di widget ini menggunakan min-h-6 (ukuran lebih kompakt), area sentuh tetap dipakai via tombol pembungkus
    expect(bar).toContain('size-11 rounded-full')
    expect(bar).toContain('min-h-6')

    const widget = read('components/widgets/prayer-time-widget.tsx')
    expect(widget).toContain('size-11 md:size-7')
  })
})
