// Definisi butir laporan Safari Ramadan — sumber: teks resmi pemilik proyek.
// Domain murni: Zod + konstanta, tanpa Prisma/Next.
import { z } from 'zod'

export const NOMOR_LAPORAN = [1, 2, 3, 4, 5] as const
export type NomorLaporan = (typeof NOMOR_LAPORAN)[number]

export interface FieldDef {
  name: string
  label: string
  kind: 'number' | 'text'
}

export const LAPORAN_JUDUL: Record<NomorLaporan, string> = {
  1: 'Laporan I — Jumlah Delegasi, Teknis Pemberangkatan, Lokasi, Titik Dakwah, Titik Mukim, MCK & Fasilitas',
  2: 'Laporan II — Cek Kegiatan Delegasi, Konsumsi, Kondisi Ekonomi Masyarakat, Sikap & Perhatian PC/PW LIM/HIMASAL, Cek Data Delegasi dan Mediator, Sowan Tokoh Masyarakat',
  3: 'Laporan III — Tingkat Keagamaan, Teknis Pemantauan, Partisipasi, Perkembangan Kegiatan, Mu’āsyarah dan Anjangsana',
  4: 'Laporan IV — Laporan Hasil Sidak, Tanggapan Masyarakat, Daya Serap Materi, Perkembangan Program Panitia, Perkembangan Mu’āsyarah',
  5: 'Laporan V — Teknis Penutupan dan Pemulangan, Validasi Data Delegasi, Masukan dari Masyarakat, Tindak Lanjut',
}

export const LAPORAN_FIELDS: Record<NomorLaporan, FieldDef[]> = {
  1: [
    { name: 'jumlahDelegasiWajib', label: 'Jumlah Delegasi — Wajib', kind: 'number' },
    { name: 'jumlahDelegasiNonWajib', label: 'Jumlah Delegasi — Non Wajib', kind: 'number' },
    { name: 'jumlahDelegasiQodlo', label: 'Jumlah Delegasi — Qodlo', kind: 'number' },
    { name: 'teknisPemberangkatan', label: 'Teknis Pemberangkatan', kind: 'text' },
    { name: 'lokasiSafariDakwah', label: 'Lokasi Safari Dakwah', kind: 'text' },
    { name: 'titikDakwah', label: 'Titik Dakwah', kind: 'text' },
    { name: 'titikMukim', label: 'Titik Mukim', kind: 'text' },
    { name: 'mckDanFasilitas', label: 'MCK & Fasilitas', kind: 'text' },
  ],
  2: [
    { name: 'cekKegiatanDelegasi', label: 'Cek Kegiatan Delegasi', kind: 'text' },
    { name: 'konsumsi', label: 'Konsumsi', kind: 'text' },
    { name: 'kondisiEkonomiMasyarakat', label: 'Kondisi Ekonomi Masyarakat', kind: 'text' },
    { name: 'sikapPerhatianPcPwHimasal', label: 'Sikap & Perhatian PC LIM, PW LIM atau HIMASAL', kind: 'text' },
    { name: 'cekDataDelegasiDanMediator', label: 'Cek Data Delegasi dan Mediator', kind: 'text' },
    { name: 'sowanTokohMasyarakat', label: 'Sowan Tokoh Masyarakat', kind: 'text' },
  ],
  3: [
    { name: 'tingkatKeagamaanMasyarakat', label: 'Tingkat Keagamaan Masyarakat', kind: 'text' },
    { name: 'teknisPemantauanPcPwBsr', label: 'Teknis Pemantauan PC/PW BSR', kind: 'text' },
    { name: 'partisipasiMasyarakat', label: 'Partisipasi Masyarakat dalam Kegiatan', kind: 'text' },
    { name: 'perkembanganKegiatanDelegasi', label: 'Perkembangan Kegiatan Delegasi', kind: 'text' },
    { name: 'muasyarahDanAnjangsana', label: 'Mu’āsyarah dan Anjangsana', kind: 'text' },
  ],
  4: [
    { name: 'laporanHasilSidak', label: 'Laporan Hasil Sidak', kind: 'text' },
    { name: 'tanggapanMasyarakat', label: 'Tanggapan Masyarakat terhadap Delegasi', kind: 'text' },
    { name: 'tingkatDayaSerapMateri', label: 'Tingkat Daya Serap Masyarakat terhadap Materi', kind: 'text' },
    { name: 'perkembanganProgramPanitia', label: 'Perkembangan Program dari Panitia', kind: 'text' },
    { name: 'perkembanganMuasyarah', label: 'Perkembangan Mu’āsyarah dan Anjangsana kepada Masyarakat', kind: 'text' },
  ],
  5: [
    { name: 'teknisPenutupanDanPemulangan', label: 'Teknis Penutupan dan Pemulangan', kind: 'text' },
    { name: 'validasiDataDelegasi', label: 'Validasi Data Delegasi', kind: 'text' },
    { name: 'masukanDariMasyarakat', label: 'Masukan dari Masyarakat', kind: 'text' },
    { name: 'tindakLanjut', label: 'Tindak Lanjut atas Tanggapan Masyarakat', kind: 'text' },
  ],
}

const teks = z.string().trim().max(2000).optional().transform((value) => (value ? value : undefined))
const jumlah = z.coerce.number().int().min(0).default(0)

const umum = {
  panitiaSafariDaerahId: z.string().min(1, 'Pilih Panitia Safari Daerah'),
  periode: z.string().trim().min(1, 'Isi periode laporan').max(20),
  status: z.enum(['DRAFT', 'DIKIRIM']).default('DRAFT'),
}

export const laporanSchemas = {
  1: z.object({
    ...umum,
    jumlahDelegasiWajib: jumlah,
    jumlahDelegasiNonWajib: jumlah,
    jumlahDelegasiQodlo: jumlah,
    teknisPemberangkatan: teks,
    lokasiSafariDakwah: teks,
    titikDakwah: teks,
    titikMukim: teks,
    mckDanFasilitas: teks,
  }),
  2: z.object({
    ...umum,
    cekKegiatanDelegasi: teks,
    konsumsi: teks,
    kondisiEkonomiMasyarakat: teks,
    sikapPerhatianPcPwHimasal: teks,
    cekDataDelegasiDanMediator: teks,
    sowanTokohMasyarakat: teks,
  }),
  3: z.object({
    ...umum,
    tingkatKeagamaanMasyarakat: teks,
    teknisPemantauanPcPwBsr: teks,
    partisipasiMasyarakat: teks,
    perkembanganKegiatanDelegasi: teks,
    muasyarahDanAnjangsana: teks,
  }),
  4: z.object({
    ...umum,
    laporanHasilSidak: teks,
    tanggapanMasyarakat: teks,
    tingkatDayaSerapMateri: teks,
    perkembanganProgramPanitia: teks,
    perkembanganMuasyarah: teks,
  }),
  5: z.object({
    ...umum,
    teknisPenutupanDanPemulangan: teks,
    validasiDataDelegasi: teks,
    masukanDariMasyarakat: teks,
    tindakLanjut: teks,
  }),
} as const

// Tipe hasil query laporan untuk detail view
export interface LaporanDetail {
  id: string
  periode: string
  status: 'DRAFT' | 'DIKIRIM' | 'DITERIMA' | 'DITOLAK'
  panitiaSafariDaerah: { id: string; kodeIndeks: string; nama: string }
  updatedAt: Date
  // Nilai semua butir laporan (nama field -> nilai tersimpan) untuk review/pengisian ulang.
  nilai: Record<string, string | number | null>
}

export type LaporanInput<N extends NomorLaporan> = z.infer<(typeof laporanSchemas)[N]>
