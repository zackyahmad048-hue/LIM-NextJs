// components/layout/nav-config.test.ts
import { describe, it, expect } from 'vitest'
import { getNavGroups } from '@/components/layout/nav-config'

describe('getNavGroups', () => {
  describe('group labels', () => {
    it('should have correct group names per simplified taxonomy', () => {
      const labels = getNavGroups('OWNER').map((g) => g.label)
      expect(labels).toContain('Utama')
      expect(labels).toContain('Administrasi')
      expect(labels).toContain('Program')
      expect(labels).toContain('Konten')
      expect(labels).toContain('Pengaturan')
      expect(labels).not.toContain('Management')
    })

    it('should not show empty groups', () => {
      const guestGroups = getNavGroups('GURU_BANTU')
      expect(guestGroups.length).toBeGreaterThan(0)
      expect(guestGroups.every((g) => g.items.length > 0)).toBe(true)
    })
  })

  describe('Utama group', () => {
    it('should have Ringkasan with badge under Utama', () => {
      const groups = getNavGroups('OWNER')
      const utamaGroup = groups.find((g) => g.label === 'Utama')
      const ringkasanItem = utamaGroup?.items.find((i) => i.label === 'Ringkasan')
      expect(ringkasanItem).toBeDefined()
      expect(ringkasanItem?.badge).toBeUndefined()
    })

    it('should show badge for Ringkasan when count is positive', () => {
      const groups = getNavGroups('OWNER', { taskQueue: 3 })
      const ringkasanItem = groups.find((g) => g.label === 'Utama')?.items.find((i) => i.label === 'Ringkasan')
      expect(ringkasanItem?.badge).toBe(3)
    })
  })

  describe('Administrasi group', () => {
    it('should have Persuratan under Administrasi', () => {
      const groups = getNavGroups('OWNER')
      const labels = groups.find((g) => g.label === 'Administrasi')?.items.map((i) => i.label) ?? []
      expect(labels).toContain('Persuratan')
      expect(labels).not.toContain('Database')
    })

    it('should hide Administrasi from role without persuratan permission', () => {
      const groups = getNavGroups('GURU_BANTU')
      expect(groups.find((g) => g.label === 'Administrasi')).toBeUndefined()
    })
  })

  describe('Program group', () => {
    it('should have Wajib Khidmah submenu with expected children', () => {
      const groups = getNavGroups('OWNER')
      const wk = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Wajib Khidmah')
      const children = wk?.children?.map((c) => c.label) ?? []
      expect(children).toEqual(['Penugasan', 'Laporan mingguan', 'Cross-check', 'Evaluasi', 'Jadwal tahun ajaran', 'Permohonan guru bantu'])
    })

    it('should group Safari as submenu and keep role-restricted children', () => {
      const ownerSafari = getNavGroups('OWNER').find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')
      expect(ownerSafari?.children?.map((c) => c.label)).toEqual(['Ringkasan', 'Jurnal', 'Laporan', 'Delegasi & Panitia'])

      const panitiaSafari = getNavGroups('PANITIA_SAFARI_DAERAH').find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')
      expect(panitiaSafari?.children?.map((c) => c.label)).toEqual(['Ringkasan', 'Jurnal', 'Laporan', 'Delegasi & Panitia'])
    })

    it('should not exceed 4 Safari menus for any role', () => {
      const roles = ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH', 'DELEGASI_SAFARI_DAERAH'] as const
      for (const role of roles) {
        const labels = getNavGroups(role).find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')?.children?.map((c) => c.label) ?? []
        expect(labels.length, role).toBeLessThanOrEqual(4)
      }
    })

    it('should hide dead Safari menus per role', () => {
      const labelsFor = (role: Parameters<typeof getNavGroups>[0]) =>
        getNavGroups(role).find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')?.children?.map((c) => c.label) ?? []
      // Panitia dan delegasi tidak bisa membaca laporan sidak; menunya tidak ditampilkan.
      expect(labelsFor('PANITIA_SAFARI_DAERAH')).not.toContain('Sidak')
      expect(labelsFor('DELEGASI_SAFARI_DAERAH')).not.toContain('Sidak')
      // Sub-menu lama sudah jadi tab di hub, bukan menu terpisah.
      for (const role of ['OWNER', 'ADMIN_SEKRETARIAT', 'PW'] as const) {
        expect(labelsFor(role)).not.toContain('Panitia')
        expect(labelsFor(role)).not.toContain('Basecamp')
        expect(labelsFor(role)).not.toContain('Sidak')
      }
      // Hanya OWNER dan ADMIN_SEKRETARIAT yang masih punya entri Akun panitia (di dalam hub).
      expect(labelsFor('OWNER')).not.toContain('Akun panitia')
      // Delegasi berandanya Jurnal: Ringkasan disembunyikan, menu hub bernama "Data saya".
      expect(labelsFor('DELEGASI_SAFARI_DAERAH')).not.toContain('Ringkasan')
      expect(labelsFor('DELEGASI_SAFARI_DAERAH')).toContain('Data saya')
      expect(labelsFor('OWNER')).toContain('Delegasi & Panitia')
    })

    it('should show Safari Ramadan badge', () => {
      const groups = getNavGroups('OWNER', { safari: 5 })
      const safariItem = groups.find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')
      expect(safariItem?.badge).toBe(5)
    })

    it('should show Pesantren, Dakwah, and Daerah Binaan as submenus', () => {
      const program = getNavGroups('OWNER').find((g) => g.label === 'Program')
      expect(program?.items.find((i) => i.label === 'Pesantren Ramadan')?.children?.map((c) => c.label)).toEqual(['Sekolah mitra', 'Bank materi', 'Laporan harian', 'Penugasan', 'Umpan balik'])
      expect(program?.items.find((i) => i.label === 'Dakwah Digital')?.children?.map((c) => c.label)).toEqual(['Konten', 'Event dan pendaftar'])
      expect(program?.items.find((i) => i.label === 'Daerah Binaan')?.children?.map((c) => c.label)).toEqual(['Ringkasan wilayah', 'Laporan bulanan'])
    })

    it('should keep Laporan role rules and surface it to delegasi (read only)', () => {
      const labelsFor = (role: Parameters<typeof getNavGroups>[0]) =>
        getNavGroups(role).find((g) => g.label === 'Program')?.items.find((i) => i.label === 'Safari Ramadan')?.children?.map((c) => c.label) ?? []
      for (const role of ['OWNER', 'ADMIN_SEKRETARIAT', 'ADMIN_BIDANG_SAFARI', 'PW', 'PC', 'PANITIA_SAFARI_DAERAH', 'DELEGASI_SAFARI_DAERAH'] as const) {
        expect(labelsFor(role), role).toContain('Laporan')
      }
      // Di luar Safari, menu tidak boleh berubah.
      expect(labelsFor('PAC')).toEqual([])
    })
  })

  describe('Konten and Pengaturan groups', () => {
    it('should show CMS submenu and Falak under Konten for OWNER', () => {
      const konten = getNavGroups('OWNER').find((g) => g.label === 'Konten')
      expect(konten?.items.find((i) => i.label === 'CMS')?.children?.map((c) => c.label)).toEqual(['Artikel', 'Kategori'])
      expect(konten?.items.find((i) => i.label === 'Falak')?.href).toBe('/dashboard/falak/konfigurasi')
    })

    it('should show Falak but not CMS to GURU_BANTU', () => {
      const konten = getNavGroups('GURU_BANTU').find((g) => g.label === 'Konten')
      expect(konten?.items.find((i) => i.label === 'Falak')).toBeDefined()
      expect(konten?.items.find((i) => i.label === 'CMS')).toBeUndefined()
    })

    it('should keep OWNER-only settings and non-OWNER kepengurusan visibility (D1)', () => {
      const owner = getNavGroups('OWNER')
      expect(owner.find((g) => g.label === 'Pengaturan')?.items.map((i) => i.label)).toEqual(['Pengguna', 'Matrix Hak Akses', 'Unit Organisasi', 'Periode Khidmat'])
      expect(owner.find((g) => g.label === 'Kepengurusan')).toBeUndefined()

      const pc = getNavGroups('PC')
      expect(pc.find((g) => g.label === 'Pengaturan')).toBeUndefined()
      expect(pc.find((g) => g.label === 'Kepengurusan')?.items.map((i) => i.label)).toEqual(['Unit Organisasi', 'Periode Khidmat'])
    })

    it('should not show dead Akun Safari item', () => {
      const all = getNavGroups('OWNER').flatMap((g) => g.items.flatMap((i) => [i, ...(i.children ?? [])]))
      expect(all.some((i) => i.href === '/dashboard/fresh/akun' || i.label === 'Akun Safari')).toBe(false)
    })
  })
})
