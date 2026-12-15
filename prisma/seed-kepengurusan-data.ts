// Sumber kebenaran kode indeks hierarki kepengurusan (diberikan Owner).
// Dipakai seed kepengurusan (121 unit) + bidang PP (9) — ADR-018 PR-2.
// Tidak mengimpor generated client agar bisa di-typecheck/diuji.


export type Tingkat = 'PP' | 'BIDANG_PP' | 'PW' | 'PC'

export interface KodeIndeksRow {
  kodeIndeks: string
  nama: string
  tingkat: Tingkat
  parentKode?: string
}

const BIDANG_PP: Array<[string, string]> = [
  ['PP.I', 'Bidang Safari Dakwah Rutinan'],
  ['PP.II', 'Bidang Penelitian dan Pengembangan'],
  ['PP.III', 'Bidang Safari Ramadan'],
  ['PP.IV', 'Bidang Pesantren Ramadan'],
  ['PP.V', 'Bidang Dakwah Digital'],
  ['PP.VI', 'Bidang Wajib Khidmah'],
  ['PP.VII', 'Bidang Pemberdayaan Ekonomi'],
  ['PP.VIII', 'Bidang Pendidikan dan Kaderisasi'],
  ['PP.IX', 'Bidang Kajian Karya Ilmiah'],
]

const PW: Array<[string, string]> = [
  ['PW.I', 'Jawa Timur'],
  ['PW.II', 'Jawa Tengah'],
  ['PW.III', 'Daerah Istimewa Yogyakarta'],
  ['PW.IV', 'Jawa Barat'],
  ['PW.V', 'Jabodetabek'],
  ['PW.VI', 'Banten'],
  ['PW.VII', 'Lampung'],
  ['PW.VIII', 'Sumatera Selatan'],
  ['PW.IX', 'Bangka Belitung'],
  ['PW.X', 'Bengkulu'],
  ['PW.XI', 'Jambi'],
  ['PW.XII', 'Riau'],
  ['PW.XIV', 'Sumatera Utara'],
  ['PW.XVIII', 'Aceh'],
  ['PW.XIX', 'Kalimantan Timur'],
  ['PW.XX', 'Kalimantan Barat'],
  ['PW.XXI', 'Bali'],
]

const PC: Array<{ parent: string; items: Array<[string, string]> }> = [
  {
    parent: 'PW.I',
    items: [
      ['PC.I.1', 'Cabang Kediri'],
      ['PC.I.2', 'Cabang Nganjuk'],
      ['PC.I.3', 'Cabang Blitar'],
      ['PC.I.4', 'Cabang Tulungagung'],
      ['PC.I.5', 'Cabang Trenggalek'],
      ['PC.I.6', 'Cabang Jombang'],
      ['PC.I.7', 'Cabang Mojokerto'],
      ['PC.I.8', 'Cabang Surabaya'],
      ['PC.I.9', 'Cabang Sidoarjo'],
      ['PC.I.10', 'Cabang Malang Raya'],
      ['PC.I.11', 'Cabang Pasuruan'],
      ['PC.I.12', 'Cabang Probolinggo'],
      ['PC.I.13', 'Cabang Jember'],
      ['PC.I.14', 'Cabang Lumajang'],
      ['PC.I.15', 'Cabang Bondowoso & Situbondo'],
      ['PC.I.16', 'Cabang Banyuwangi'],
      ['PC.I.17', 'Cabang Ponorogo'],
      ['PC.I.18', 'Cabang Magetan'],
      ['PC.I.19', 'Cabang Ngawi'],
      ['PC.I.20', 'Cabang Madiun'],
      ['PC.I.21', 'Cabang Pacitan'],
      ['PC.I.22', 'Cabang Bojonegoro'],
      ['PC.I.23', 'Cabang Tuban'],
      ['PC.I.24', 'Cabang Lamongan'],
      ['PC.I.25', 'Cabang Bangkalan'],
      ['PC.I.26', 'Cabang Sampang'],
      ['PC.I.27', 'Cabang Pamekasan'],
      ['PC.I.28', 'Cabang Sumenep'],
    ],
  },
  {
    parent: 'PW.II',
    items: [
      ['PC.II.1', 'Cabang Sragen'],
      ['PC.II.2', 'Cabang Karanganyar'],
      ['PC.II.3', 'Cabang Boyolali'],
      ['PC.II.4', 'Cabang Wonogiri'],
      ['PC.II.5', 'Cabang Klaten'],
      ['PC.II.6', 'Cabang Rembang'],
      ['PC.II.7', 'Cabang Blora'],
      ['PC.II.8', 'Cabang Pati'],
      ['PC.II.9', 'Cabang Grobogan'],
      ['PC.II.10', 'Cabang Demak'],
      ['PC.II.11', 'Cabang Kudus'],
      ['PC.II.12', 'Cabang Jepara'],
      ['PC.II.13', 'Cabang Semarang & Salatiga'],
      ['PC.II.14', 'Cabang Kota Semarang'],
      ['PC.II.15', 'Cabang Kendal'],
      ['PC.II.16', 'Cabang Magelang'],
      ['PC.II.17', 'Cabang Purworejo'],
      ['PC.II.18', 'Cabang Temanggung'],
      ['PC.II.19', 'Cabang Wonosobo'],
      ['PC.II.20', 'Cabang Banjarnegara'],
      ['PC.II.21', 'Cabang Kebumen'],
      ['PC.II.22', 'Cabang Purbalingga'],
      ['PC.II.23', 'Cabang Banyumas'],
      ['PC.II.24', 'Cabang Cilacap'],
      ['PC.II.25', 'Cabang Pekalongan'],
      ['PC.II.26', 'Cabang Pemalang'],
      ['PC.II.27', 'Cabang Batang'],
      ['PC.II.28', 'Cabang Brebes'],
      ['PC.II.29', 'Cabang Tegal'],
    ],
  },
  // Koreksi Owner: Jawa Barat memakai PC.IV.* (mengikuti PW.IV).
  {
    parent: 'PW.IV',
    items: [
      ['PC.IV.1', 'Cabang Cirebon'],
      ['PC.IV.2', 'Cabang Indramayu'],
      ['PC.IV.3', 'Cabang Karawang - Purwakarta'],
      ['PC.IV.4', 'Cabang Subang'],
      ['PC.IV.5', 'Cabang Kuningan'],
      ['PC.IV.6', 'Cabang Priangan'],
      ['PC.IV.7', 'Cabang Priangan Timur'],
      ['PC.IV.8', 'Cabang Majalengka'],
      ['PC.IV.9', 'Cabang Cianjur'],
      ['PC.IV.10', 'Cabang Sukabumi'],
    ],
  },
  {
    parent: 'PW.V',
    items: [
      ['PC.V.1', 'Cabang Depok & Bogor'],
      ['PC.V.2', 'Cabang Jakarta Timur & Pusat'],
      ['PC.V.3', 'Cabang Jakarta Barat'],
      ['PC.V.4', 'Cabang Jakarta Utara'],
      ['PC.V.5', 'Cabang Jakarta Selatan'],
      ['PC.V.6', 'Cabang Bekasi Raya'],
      ['PC.V.7', 'Cabang Tangerang Raya'],
    ],
  },
  {
    parent: 'PW.VI',
    items: [
      ['PC.VI.1', 'Cabang Kota Pandeglang'],
      ['PC.VI.2', 'Cabang Lebak'],
      ['PC.VI.3', 'Cabang Kota Serang'],
      ['PC.VI.4', 'Cabang Serang Barat'],
      ['PC.VI.5', 'Cabang Serang Timur'],
      ['PC.VI.6', 'Cabang Kab. Pandeglang'],
      ['PC.VI.7', 'Cabang Tangerang'],
    ],
  },
  {
    parent: 'PW.VII',
    items: [
      ['PC.VII.1', 'Cabang Pringsewu'],
      ['PC.VII.2', 'Cabang Tanggamus'],
      ['PC.VII.3', 'Cabang Lampung Timur'],
      ['PC.VII.4', 'Cabang Lampung Selatan'],
      ['PC.VII.5', 'Cabang Tulang Bawang'],
      ['PC.VII.6', 'Cabang Pesawaran'],
      ['PC.VII.7', 'Cabang Lampung Tengah'],
      ['PC.VII.8', 'Cabang Way Kanan'],
      ['PC.VII.9', 'Cabang Mesuji'],
      ['PC.VII.10', 'Cabang Lampung Barat'],
      ['PC.VII.11', 'Cabang Lampung Utara'],
      ['PC.VII.12', 'Cabang Bandar Lampung'],
      ['PC.VII.13', 'Cabang Tulang Bawang Barat'],
    ],
  },
  {
    parent: 'PW.VIII',
    items: [
      ['PC.VIII.1', 'Cabang Ogan Komering Ilir'],
      ['PC.VIII.2', 'Cabang Ogan Komering Ulu Timur'],
      ['PC.VIII.3', 'Cabang Banyuasin'],
      ['PC.VIII.4', 'Cabang Musi Banyuasin'],
      ['PC.VIII.5', 'Cabang Ogan Komering Ulu'],
      ['PC.VIII.6', 'Cabang Muara Enim'],
      ['PC.VIII.7', 'Cabang Musirawas'],
    ],
  },
  // PC.IX memang tidak punya parent PW (koreksi Owner).
  {
    parent: '',
    items: [
      ['PC.IX.1', 'Cabang Lombok'],
      ['PC.IX.2', 'Cabang Batam'],
    ],
  },
]

const bidangRows: KodeIndeksRow[] = BIDANG_PP.map(([kodeIndeks, nama]) => ({
  kodeIndeks,
  nama,
  tingkat: 'BIDANG_PP',
  parentKode: 'PP',
}))

const pwRows: KodeIndeksRow[] = PW.map(([kodeIndeks, nama]) => ({
  kodeIndeks,
  nama,
  tingkat: 'PW',
  parentKode: 'PP',
}))

const pcRows: KodeIndeksRow[] = PC.flatMap(({ parent, items }) =>
  items.map(([kodeIndeks, nama]) => ({
    kodeIndeks,
    nama,
    tingkat: 'PC' as const,
    parentKode: parent || undefined,
  })),
)

export const KODE_INDEKS: KodeIndeksRow[] = [
  { kodeIndeks: 'PP', nama: 'Pengurus Pusat', tingkat: 'PP' },
  ...bidangRows,
  ...pwRows,
  ...pcRows,
]
