import { notFound } from 'next/navigation'
import { LAPORAN_FIELDS } from '@/modules/fresh-start/domain/laporan.schema'
import type { LaporanRow } from '@/modules/fresh-start/application/laporan-service'
import { LaporanTable } from '@/modules/fresh-start/presentation/components/laporan-table'
import { RosterTable, type RosterItem } from '@/modules/fresh-start/presentation/components/roster-table'
import { DelegasiSafariTable, type DelegasiSafariItem } from '@/modules/fresh-start/presentation/components/delegasi-safari-table'
import { BreakToggle } from './break-toggle'

// Break-ui: halaman dev-only untuk menguji tabel dengan data terburuk yang realistis.
// Tidak pernah tersedia di production. (searchParams membuatnya dinamis.)

type Mode = 'demo' | 'worst' | 'empty' | 'one' | 'huge'

const panitiaDemo = { id: 'p-seed', kodeIndeks: 'PW.I', nama: 'Jawa Timur' }

function laporanDemo(): LaporanRow[] {
  return [
    {
      id: 'l1', periode: '1448H', status: 'DIKIRIM', panitiaSafariDaerah: panitiaDemo,
      nilai: { jumlahDelegasiWajib: 12, jumlahDelegasiNonWajib: 3, jumlahDelegasiQodlo: 1, teknisPemberangkatan: 'Kereta pagi', lokasiSafariDakwah: 'Kediri', titikDakwah: 'Masjid Nurul Huda', titikMukim: 'Rumah mediator', mckDanFasilitas: 'Cukup' },
    },
  ]
}

function laporanWorst(): LaporanRow[] {
  const panjang = 'Berangkat pukul 04.00 dari terminal utama lalu berkumpul di halaman masjid sebelum berangkat bersama rombongan. '.repeat(4).trim()
  return [
    {
      id: 'w1', periode: '1448H', status: 'DITERIMA',
      panitiaSafariDaerah: { id: 'pw1', kodeIndeks: 'PC.VIII.12', nama: 'Aleksandra Wiśniewska-Kowalczyk' },
      nilai: { jumlahDelegasiWajib: 1000000, jumlahDelegasiNonWajib: 0, jumlahDelegasiQodlo: 1, teknisPemberangkatan: panjang, lokasiSafariDakwah: 'Baris satu\nBaris dua', titikDakwah: '🦊 Masjid Nurul Huda', titikMukim: '<b>Balai RW</b> & **catatan**', mckDanFasilitas: 'Benachrichtigungseinstellungen'.repeat(6) },
    },
    {
      id: 'w2', periode: '1', status: 'DRAFT',
      panitiaSafariDaerah: { id: 'pw2', kodeIndeks: 'PW.I', nama: 'Jo' },
      nilai: { jumlahDelegasiWajib: 0, jumlahDelegasiNonWajib: 0, jumlahDelegasiQodlo: 0, teknisPemberangkatan: null, lokasiSafariDakwah: null, titikDakwah: null, titikMukim: null, mckDanFasilitas: null },
    },
    {
      id: 'w3', periode: '1448H', status: 'DIKIRIM',
      panitiaSafariDaerah: { id: 'pw3', kodeIndeks: 'PC.I.1', nama: 'Đặng Thị Ngọc Hân' },
      nilai: { jumlahDelegasiWajib: 1, jumlahDelegasiNonWajib: 1, jumlahDelegasiQodlo: 0, teknisPemberangkatan: '  Sam   Lee ', lokasiSafariDakwah: '王秀英', titikDakwah: 'نور الهدى عبد الرحمن', titikMukim: "Seán O'Brien-Ó Súilleabháin", mckDanFasilitas: 'Cukup' },
    },
    {
      id: 'w4', periode: '1448H', status: 'DITOLAK',
      panitiaSafariDaerah: { id: 'pw4', kodeIndeks: 'PC.VIII.13', nama: 'Aleksandra Wiśniewska-Kowalczyk' },
      nilai: { jumlahDelegasiWajib: 999999999, jumlahDelegasiNonWajib: 2, jumlahDelegasiQodlo: 2147483647, teknisPemberangkatan: 'a'.repeat(200), lokasiSafariDakwah: '', titikDakwah: 'x'.repeat(200), titikMukim: 'Posko', mckDanFasilitas: '' },
    },
  ]
}

function laporanHuge(): LaporanRow[] {
  return Array.from({ length: 1000 }, (_, i) => ({
    id: `h${i}`,
    periode: `${1440 + (i % 8)}H`,
    status: (['DRAFT', 'DIKIRIM', 'DITERIMA', 'DITOLAK'] as const)[i % 4],
    panitiaSafariDaerah: { id: `ph${i % 130}`, kodeIndeks: `PC.I.${(i % 130) + 1}`, nama: `Panitia ${i % 130}` },
    nilai: { jumlahDelegasiWajib: i, jumlahDelegasiNonWajib: 0, jumlahDelegasiQodlo: 0, teknisPemberangkatan: null, lokasiSafariDakwah: null, titikDakwah: null, titikMukim: null, mckDanFasilitas: null },
  }))
}

function rosterWorst(): RosterItem[] {
  return [
    {
      id: 'r1', delegasiNama: 'Christopher Alexander Montgomery III', kultum: '✓ (1000000)', muasyaroh: '✓',
      imam: '✓ ✓ ✓ ✓ ✓', tarawih: '✓', tpq: '✓ (0 santri)', ngajiKuping: '✓', kuliahSubuh: '✓', ziarah: '✓', bakti: '✓',
      kegiatanPositif: 'Gotong royong membersihkan masjid dan halaman sekitarnya bersama warga dusun. '.repeat(6).trim(),
      kendala: 'Baris satu\nBaris dua ' + 'Benachrichtigungseinstellungen '.repeat(4),
    },
    {
      id: 'r2', delegasiNama: 'J', kultum: '-', muasyaroh: '-', imam: '- - - - -', tarawih: '-',
      tpq: '-', ngajiKuping: '-', kuliahSubuh: '-', ziarah: '-', bakti: '-', kegiatanPositif: '-', kendala: '-',
    },
    {
      id: 'r3', delegasiNama: '👩🏽‍💻 Priya', kultum: '✓ (1)', muasyaroh: '-', imam: '✓ - - ✓ -', tarawih: '-',
      tpq: '✓ (1 santri)', ngajiKuping: '-', kuliahSubuh: '✓', ziarah: '-', bakti: '✓',
      kegiatanPositif: 'Mengajar anak-anak mengaji', kendala: 'Hujan deras',
    },
  ]
}

function rosterHuge(): RosterItem[] {
  return Array.from({ length: 300 }, (_, i) => ({
    id: `rh${i}`, delegasiNama: `Delegasi ${i + 1}`, kultum: i % 2 ? '✓' : '-', muasyaroh: '-', imam: '- - - - -',
    tarawih: '-', tpq: '-', ngajiKuping: '-', kuliahSubuh: '-', ziarah: '-', bakti: '-', kegiatanPositif: '-', kendala: '-',
  }))
}

function delegasiWorst(): DelegasiSafariItem[] {
  return [
    {
      id: 'd1', delegasi: 'Budi Santoso '.repeat(16).trim().slice(0, 200),
      safariDaerah: 'PC.VIII.12 · Aleksandra Wiśniewska-Kowalczyk Cabang Sangat Panjang',
      asal: '-', pondok: 'Unit · PP AL GHUROBA', kamar: 'A'.repeat(200),
      titikMukim: 'Rumah mediator dengan alamat yang sangat panjang sekali melebihi satu baris pada lebar tabel normal',
      titikDakwah: 'https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a',
      mediator: '👩🏽‍💻 Priya',
    },
    {
      id: 'd2', delegasi: 'J', safariDaerah: 'PW.I · Jawa Timur', asal: '-', pondok: '-',
      kamar: '-', titikMukim: '王秀英', titikDakwah: 'نور الهدى', mediator: 'dana',
    },
  ]
}

function delegasiHuge(): DelegasiSafariItem[] {
  return Array.from({ length: 300 }, (_, i) => ({
    id: `dh${i}`, delegasi: `Delegasi ${i + 1}`, safariDaerah: `PC.I.${(i % 28) + 1} · Panitia ${i % 28}`,
    asal: '-', pondok: '-', kamar: '-', titikMukim: 'Posko', titikDakwah: 'Masjid', mediator: 'Mediator',
  }))
}

export default async function BreakUiPage({ searchParams }: { searchParams: Promise<{ data?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound()
  const { data } = await searchParams
  const mode: Mode = (['demo', 'worst', 'empty', 'one', 'huge'] as const).includes(data as Mode) ? (data as Mode) : 'demo'

  const laporan =
    mode === 'empty' ? [] : mode === 'worst' ? laporanWorst() : mode === 'huge' ? laporanHuge() : laporanDemo()
  const roster =
    mode === 'empty' ? [] : mode === 'worst' ? rosterWorst() : mode === 'huge' ? rosterHuge() : rosterWorst().slice(0, 1).map((r) => ({ ...r, delegasiNama: 'Ahmad Santoso', kegiatanPositif: 'Gotong royong', kendala: 'Tidak ada' }))
  const delegasi =
    mode === 'empty' ? [] : mode === 'worst' ? delegasiWorst() : mode === 'huge' ? delegasiHuge() : delegasiWorst().slice(0, 1).map((d) => ({ ...d, delegasi: 'Ahmad Santoso', kamar: 'A3', titikDakwah: 'Masjid Nurul Huda' }))

  return (
    <div className="mx-auto max-w-6xl space-y-10 p-6">
      <div className="space-y-3">
        <h1 className="text-xl font-bold">Break-UI: tabel Safari</h1>
        <p className="text-sm text-muted-foreground">
          Dataset aktif: {mode}. Halaman dev-only, tidak pernah tampil di production.
        </p>
        <BreakToggle current={mode} />
      </div>

      <section className="space-y-3">
        <h2 className="font-medium">Laporan Tersimpan (Laporan I)</h2>
        <LaporanTable rows={laporan} fields={LAPORAN_FIELDS[1]} nomor={1} />
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Roster Jurnal</h2>
        <RosterTable items={roster} />
      </section>

      <section className="space-y-3">
        <h2 className="font-medium">Data Delegasi Safari Ramadan</h2>
        <DelegasiSafariTable items={delegasi} />
      </section>

    </div>
  )
}
