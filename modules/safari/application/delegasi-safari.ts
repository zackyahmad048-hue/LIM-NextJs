// modules/safari/application/delegasi-safari.ts
import type { DelegasiRepository, CreateDelegasiData } from '@/modules/safari/domain/delegasi-safari.repository'
import type { CreateDelegasiInput, CreateJurnalInput } from '@/modules/safari/domain/delegasi-safari.schema'

export class DelegasiError extends Error {
  constructor(message: string) { super(message); this.name = 'DelegasiError' }
}

export async function createDelegasi(repo: DelegasiRepository, input: CreateDelegasiInput) {
  const data: CreateDelegasiData = {
    titikMukimId: input.titikMukimId,
    titikDakwahId: input.titikDakwahId,
    userId: input.userId,
    namaLengkap: input.namaLengkap,
    noHp: input.noHp,
    asalPondok: input.asalPondok,
  }
  return repo.createDelegasi(data)
}

export async function createJurnal(repo: DelegasiRepository, input: CreateJurnalInput, sessionUserId: string) {
  const delegasi = await repo.findDelegasiByUser(sessionUserId)
  if (!delegasi || delegasi.id !== input.delegasiId) {
    throw new DelegasiError('Anda tidak memiliki akses ke delegasi ini')
  }
  if (delegasi.status !== 'AKTIF') {
    throw new DelegasiError('Delegasi tidak aktif')
  }
  return repo.createJurnal({
    delegasiId: input.delegasiId,
    tanggal: input.tanggal,
    kultumDilaksanakan: input.kultumDilaksanakan,
    muasyarohDilaksanakan: input.muasyarohDilaksanakan,
    imamSubuh: input.imamSubuh,
    imamDzuhur: input.imamDzuhur,
    imamAshar: input.imamAshar,
    imamMaghrib: input.imamMaghrib,
    imamIsya: input.imamIsya,
    imamTarawihDilaksanakan: input.imamTarawihDilaksanakan,
    mengajarTpqDilaksanakan: input.mengajarTpqDilaksanakan,
    ngajiKupingDilaksanakan: input.ngajiKupingDilaksanakan,
    kuliahSubuhDilaksanakan: input.kuliahSubuhDilaksanakan,
    ziarahMakamDilaksanakan: input.ziarahMakamDilaksanakan,
    baktiSosialDilaksanakan: input.baktiSosialDilaksanakan,
    adaKendala: input.adaKendala,
    kultumIsi: input.kultumIsi,
    kultumCatatan: input.kultumCatatan,
    muasyarohCatatan: input.muasyarohCatatan,
    pelajaranTpq: input.pelajaranTpq,
    ngajiKupingMateri: input.ngajiKupingMateri,
    kulsubIsi: input.kulsubIsi,
    kulsubCatatan: input.kulsubCatatan,
    ziarahCatatan: input.ziarahCatatan,
    baktiSosialCatatan: input.baktiSosialCatatan,
    kegiatanPositifLain: input.kegiatanPositifLain,
    kendalaCatatan: input.kendalaCatatan,
    catatanUmum: input.catatanUmum,
    kultumJumlahJamaah: input.kultumJumlahJamaah,
    jumlahSantriTpq: input.jumlahSantriTpq,
    kulsubJumlahJamaah: input.kulsubJumlahJamaah,
  })
}