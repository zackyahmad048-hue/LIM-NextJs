// modules/safari/domain/laporan-safari.types.ts
// ADR-019 PR-6c-1: tipe domain Laporan Safari I-V (tanpa Prisma).
// Label dan nama field diambil dari definisi fresh-start lama (git history
// modules/fresh-start/domain/laporan.schema.ts), tidak disalin mentah.

export type JenisLaporanSafari = 'I' | 'II' | 'III' | 'IV' | 'V'

export type LaporanSafariStatus = 'DRAFT' | 'DIKIRIM'

export const JENIS_LAPORAN_SAFARI: readonly JenisLaporanSafari[] = ['I', 'II', 'III', 'IV', 'V']

export interface LaporanFieldDef {
  name: string
  label: string
  kind: 'number' | 'text'
}

export const LAPORAN_SAFARI_JUDUL: Record<JenisLaporanSafari, string> = {
  I: 'Laporan I — Jumlah Delegasi, Teknis Pemberangkatan, Lokasi, Titik Dakwah, Titik Mukim, MCK & Fasilitas',
  II: 'Laporan II — Cek Kegiatan Delegasi, Konsumsi, Kondisi Ekonomi Masyarakat, Sikap & Perhatian PC/PW LIM/HIMASAL, Cek Data Delegasi dan Mediator, Sowan Tokoh Masyarakat',
  III: 'Laporan III — Tingkat Keagamaan, Teknis Pemantauan, Partisipasi, Perkembangan Kegiatan, Mu\u2019\u0101syarah dan Anjangsana',
  IV: 'Laporan IV — Laporan Hasil Sidak, Tanggapan Masyarakat, Daya Serap Materi, Perkembangan Program Panitia, Perkembangan Mu\u2019\u0101syarah',
  V: 'Laporan V — Teknis Penutupan dan Pemulangan, Validasi Data Delegasi, Masukan dari Masyarakat, Tindak Lanjut',
}

export const LAPORAN_SAFARI_FIELDS: Record<JenisLaporanSafari, readonly LaporanFieldDef[]> = {
  I: [
    { name: 'jumlahDelegasiWajib', label: 'Jumlah Delegasi — Wajib', kind: 'number' },
    { name: 'jumlahDelegasiNonWajib', label: 'Jumlah Delegasi — Non Wajib', kind: 'number' },
    { name: 'jumlahDelegasiQodlo', label: 'Jumlah Delegasi — Qodlo', kind: 'number' },
    { name: 'teknisPemberangkatan', label: 'Teknis Pemberangkatan', kind: 'text' },
    { name: 'lokasiSafariDakwah', label: 'Lokasi Safari Dakwah', kind: 'text' },
    { name: 'titikDakwah', label: 'Titik Dakwah', kind: 'text' },
    { name: 'titikMukim', label: 'Titik Mukim', kind: 'text' },
    { name: 'mckDanFasilitas', label: 'MCK & Fasilitas', kind: 'text' },
  ],
  II: [
    { name: 'cekKegiatanDelegasi', label: 'Cek Kegiatan Delegasi', kind: 'text' },
    { name: 'konsumsi', label: 'Konsumsi', kind: 'text' },
    { name: 'kondisiEkonomiMasyarakat', label: 'Kondisi Ekonomi Masyarakat', kind: 'text' },
    { name: 'sikapPerhatianPcPwHimasal', label: 'Sikap & Perhatian PC LIM, PW LIM atau HIMASAL', kind: 'text' },
    { name: 'cekDataDelegasiDanMediator', label: 'Cek Data Delegasi dan Mediator', kind: 'text' },
    { name: 'sowanTokohMasyarakat', label: 'Sowan Tokoh Masyarakat', kind: 'text' },
  ],
  III: [
    { name: 'tingkatKeagamaanMasyarakat', label: 'Tingkat Keagamaan Masyarakat', kind: 'text' },
    { name: 'teknisPemantauanPcPwBsr', label: 'Teknis Pemantauan PC/PW BSR', kind: 'text' },
    { name: 'partisipasiMasyarakat', label: 'Partisipasi Masyarakat dalam Kegiatan', kind: 'text' },
    { name: 'perkembanganKegiatanDelegasi', label: 'Perkembangan Kegiatan Delegasi', kind: 'text' },
    { name: 'muasyarahDanAnjangsana', label: 'Mu\u2019\u0101syarah dan Anjangsana', kind: 'text' },
  ],
  IV: [
    { name: 'laporanHasilSidak', label: 'Laporan Hasil Sidak', kind: 'text' },
    { name: 'tanggapanMasyarakat', label: 'Tanggapan Masyarakat terhadap Delegasi', kind: 'text' },
    { name: 'tingkatDayaSerapMateri', label: 'Tingkat Daya Serap Masyarakat terhadap Materi', kind: 'text' },
    { name: 'perkembanganProgramPanitia', label: 'Perkembangan Program dari Panitia', kind: 'text' },
    { name: 'perkembanganMuasyarah', label: 'Perkembangan Mu\u2019\u0101syarah dan Anjangsana kepada Masyarakat', kind: 'text' },
  ],
  V: [
    { name: 'teknisPenutupanDanPemulangan', label: 'Teknis Penutupan dan Pemulangan', kind: 'text' },
    { name: 'validasiDataDelegasi', label: 'Validasi Data Delegasi', kind: 'text' },
    { name: 'masukanDariMasyarakat', label: 'Masukan dari Masyarakat', kind: 'text' },
    { name: 'tindakLanjut', label: 'Tindak Lanjut atas Tanggapan Masyarakat', kind: 'text' },
  ],
}

export interface LaporanSafariBaseRecord {
  id: string
  panitiaSafariDaerahId: string
  periode: string
  status: LaporanSafariStatus
  createdById: string
  unitId: string | null
  deletedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export type LaporanFieldValue = string | number | null

/** Baris generik hasil repository: kolom dasar + field isian per jenis (flat). */
export interface LaporanSafariRow extends LaporanSafariBaseRecord {
  [field: string]: string | number | boolean | null | Date
}

export type LaporanFieldValues = Record<string, string | number | undefined>
