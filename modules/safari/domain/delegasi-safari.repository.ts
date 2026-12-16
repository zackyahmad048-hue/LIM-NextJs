// modules/safari/domain/delegasi-safari.repository.ts

export interface DelegasiSafariRecord {
  id: string
  titikMukimId: string
  titikDakwahId: string
  userId: string
  unitId: string | null
  namaLengkap: string
  noHp: string
  asalPondok: string | null
  status: 'AKTIF' | 'GUGUR' | 'SELESAI' | 'IZIN'
  alasanGugur: string | null
  kategoriDelegasi: 'WAJIB' | 'NORMAL' | 'QODLO'
  sertifikasiAlQuran: boolean
  createdAt: Date
  updatedAt: Date
}

export interface JurnalHarianSafariRecord {
  id: string
  delegasiId: string
  tanggal: Date
  kultumDilaksanakan: boolean
  muasyarohDilaksanakan: boolean
  imamSubuh: boolean
  imamDzuhur: boolean
  imamAshar: boolean
  imamMaghrib: boolean
  imamIsya: boolean
  imamTarawihDilaksanakan: boolean
  mengajarTpqDilaksanakan: boolean
  ngajiKupingDilaksanakan: boolean
  kuliahSubuhDilaksanakan: boolean
  ziarahMakamDilaksanakan: boolean
  baktiSosialDilaksanakan: boolean
  adaKendala: boolean
  kultumIsi: string | null
  kultumCatatan: string | null
  muasyarohCatatan: string | null
  pelajaranTpq: string | null
  ngajiKupingMateri: string | null
  kulsubIsi: string | null
  kulsubCatatan: string | null
  ziarahCatatan: string | null
  baktiSosialCatatan: string | null
  kegiatanPositifLain: string | null
  kendalaCatatan: string | null
  catatanUmum: string | null
  kultumJumlahJamaah: number | null
  jumlahSantriTpq: number | null
  kulsubJumlahJamaah: number | null
  createdById: string | null
  deletedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface CreateDelegasiData {
  titikMukimId: string
  titikDakwahId: string
  userId: string
  namaLengkap: string
  noHp: string
  asalPondok?: string
  kategoriDelegasi?: 'WAJIB' | 'NORMAL' | 'QODLO'
  sertifikasiAlQuran?: boolean
}

export interface CreateJurnalData {
  delegasiId: string
  tanggal: Date
  kultumDilaksanakan?: boolean
  muasyarohDilaksanakan?: boolean
  imamSubuh?: boolean
  imamDzuhur?: boolean
  imamAshar?: boolean
  imamMaghrib?: boolean
  imamIsya?: boolean
  imamTarawihDilaksanakan?: boolean
  mengajarTpqDilaksanakan?: boolean
  ngajiKupingDilaksanakan?: boolean
  kuliahSubuhDilaksanakan?: boolean
  ziarahMakamDilaksanakan?: boolean
  baktiSosialDilaksanakan?: boolean
  adaKendala?: boolean
  kultumIsi?: string
  kultumCatatan?: string
  muasyarohCatatan?: string
  pelajaranTpq?: string
  ngajiKupingMateri?: string
  kulsubIsi?: string
  kulsubCatatan?: string
  ziarahCatatan?: string
  baktiSosialCatatan?: string
  kegiatanPositifLain?: string
  kendalaCatatan?: string
  catatanUmum?: string
  kultumJumlahJamaah?: number
  jumlahSantriTpq?: number
  kulsubJumlahJamaah?: number
}

export interface DelegasiRepository {
  createDelegasi(data: CreateDelegasiData): Promise<DelegasiSafariRecord>
  findDelegasiById(id: string): Promise<DelegasiSafariRecord | null>
  findDelegasiByUser(userId: string): Promise<DelegasiSafariRecord | null>
  createJurnal(data: CreateJurnalData): Promise<JurnalHarianSafariRecord>
}
