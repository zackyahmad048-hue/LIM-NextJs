// modules/safari/domain/delegasi-safari.repository.ts

export interface DelegasiSafariRecord {
  id: string
  titikMukimId: string | null
  titikDakwahId: string | null
  titikMukim: string | null
  titikDakwah: string | null
  userId: string
  unitId: string | null
  namaLengkap: string
  noHp: string
  asalPondok: string | null
  status: 'AKTIF' | 'GUGUR' | 'SELESAI' | 'IZIN'
  alasanGugur: string | null
  kategoriDelegasi: 'WAJIB' | 'NORMAL' | 'QODLO'
  sertifikasiAlQuran: boolean
  panitiaSafariDaerahId: string | null
  createdById: string | null
  deletedAt: Date | null
  asalDaerah: string | null
  jenisPondok: 'INDUK' | 'UNIT' | null
  himpunanPelajar: string | null
  unitPondok: string | null
  kamar: string | null
  kelas: string | null
  bagian: string | null
  dusun: string | null
  rtRw: string | null
  desa: string | null
  kecamatan: string | null
  kabupatenKota: string | null
  namaMediator: string | null
  createdAt: Date
  updatedAt: Date
}

export interface DelegasiAuditDraft {
  userId: string
  action: string
  metadata?: Record<string, unknown>
  ipAddress?: string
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
  userId: string
  namaLengkap: string
  noHp: string
  asalPondok?: string
  kategoriDelegasi?: 'WAJIB' | 'NORMAL' | 'QODLO'
  sertifikasiAlQuran?: boolean
  panitiaSafariDaerahId: string
  unitId: string
  createdById: string
  asalDaerah?: string
  jenisPondok?: 'INDUK' | 'UNIT'
  himpunanPelajar?: string
  unitPondok?: string
  kamar?: string
  kelas?: string
  bagian?: string
  titikMukim?: string
  titikDakwah?: string
  dusun?: string
  rtRw?: string
  desaKelurahan?: string
  kecamatan?: string
  kabupatenKota?: string
  namaMediator?: string
}

export interface UpdateDelegasiData {
  namaLengkap?: string
  noHp?: string
  asalPondok?: string
  panitiaSafariDaerahId?: string
  unitId?: string
  asalDaerah?: string
  jenisPondok?: 'INDUK' | 'UNIT'
  kategoriDelegasi?: 'WAJIB' | 'NORMAL' | 'QODLO'
  sertifikasiAlQuran?: boolean
  himpunanPelajar?: string
  unitPondok?: string
  kamar?: string
  kelas?: string
  bagian?: string
  titikMukim?: string
  titikDakwah?: string
  dusun?: string
  rtRw?: string
  desaKelurahan?: string
  kecamatan?: string
  kabupatenKota?: string
  namaMediator?: string
}

/** ADR-019: data akun baru untuk delegasi (password plaintext hanya lewat sini, tidak pernah disimpan/log). */
export interface AkunDelegasiBaru {
  email: string
  nama: string
  password: string
}

export interface HasilAkunDelegasi {
  user: { id: string; email: string }
  delegasi: DelegasiSafariRecord
}

export interface CreateDelegasiDenganAkunData {
  akun: AkunDelegasiBaru
  delegasi: Omit<CreateDelegasiData, 'userId'>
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

export interface DelegasiSafariListFilter {
  q?: string
  panitiaSafariDaerahId?: string
  jenisPondok?: 'INDUK' | 'UNIT'
  kelas?: string
  kategoriDelegasi?: 'WAJIB' | 'NORMAL' | 'QODLO'
  status?: 'aktif' | 'nonaktif' | 'semua'
  page: number
  limit: number
}

export interface DelegasiSafariListRow extends DelegasiSafariRecord {
  emailAkun: string
  akunNonaktifAt: Date | null
  akunDihapusAt: Date | null
  panitiaKodeIndeks: string | null
  panitiaNama: string | null
}

export interface DelegasiRepository {
  createDelegasiDenganAkun(data: CreateDelegasiDenganAkunData, audit: DelegasiAuditDraft): Promise<HasilAkunDelegasi>
  resetSandiDelegasi(userId: string, delegasiId: string, password: string, audit: DelegasiAuditDraft): Promise<{ email: string }>
  updateDelegasiSafari(id: string, data: UpdateDelegasiData, audit: DelegasiAuditDraft): Promise<DelegasiSafariRecord>
  softDeleteDelegasiSafari(id: string, audit: DelegasiAuditDraft): Promise<void>
  listDelegasiSafari(filter: DelegasiSafariListFilter): Promise<{ rows: DelegasiSafariListRow[]; total: number }>
  findPanitiaIdByUserId(userId: string): Promise<string | null>
  findPanitiaById(id: string): Promise<{ id: string; unitId: string | null; deletedAt: Date | null } | null>
  findUserById(id: string): Promise<{ id: string; email: string; role: string; deletedAt: Date | null } | null>
  findActiveDelegasiByUserId(userId: string): Promise<DelegasiSafariRecord | null>
  recordAudit(audit: DelegasiAuditDraft & { entityId: string }): Promise<void>
  findDelegasiById(id: string): Promise<DelegasiSafariRecord | null>
  /** Satu baris dengan email akun + panitia (bentuk baris daftar), untuk form ubah di luar daftar terpaginasi. */
  findDelegasiSafariById(id: string): Promise<DelegasiSafariListRow | null>
  findDelegasiByUser(userId: string): Promise<DelegasiSafariRecord | null>
  createJurnal(data: CreateJurnalData): Promise<JurnalHarianSafariRecord>
}
