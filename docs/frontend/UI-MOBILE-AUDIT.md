# Audit UI Mobile — Fondasi (PR-A)

Status: **audit + standar saja**. Tidak ada perubahan kode halaman di PR ini.
Standar acuan: [`UI-MOBILE-STANDAR.md`](./UI-MOBILE-STANDAR.md).

## Ruang lingkup & metode

- Perangkat uji: **360×640** (Android kecil) dan **390×844** (iPhone 12–15), Chromium headless, viewport tanpa zoom.
- Data: branch database sekali-pakai (salinan produksi) + fixture sintetis (7 delegasi, jurnal 3 hari, laporan I draf). Baris salinan yang tampil di layar sudah dianonimkan; tidak ada penulisan ke database produksi. Semua screenshot hanya memuat data sintetis (tanpa nama/email/no HP asli).
- Halaman: beranda 7 peran (Owner, Sekretariat, Bidang Safari, PW, PC, Panitia, Delegasi), sidebar buka/tutup, form Buat Akun, form Delegasi, form Jurnal, tabel Delegasi, dialog detail jurnal & laporan.
- Bukti: `docs/frontend/screenshots/before/*.png` (30 berkas, semua < 200 KB).

## Angka ringkas

| Ukuran | Hasil | Ambang standar |
|---|---|---|
| `text-xs` (12px) | **184** kemunculan | 0 — isi minimal 14px |
| `text-[10px]` / `text-[11px]` | **3** / **6** kemunculan | 0 |
| Berkas memuat teks < 14px | **76** berkas (dari `app/`, `modules/`, `components/`) | 0 |
| `<table>` mentah di luar `components/ui/table` | **17** kemunculan / **15** berkas | 0 — wajib lewat `DataTable` |
| Kontrol (`input`/`select`/`button`) tanpa penanda tinggi ≥ 40px | **236** | 0 — target 44×44 |
| `px-3 py-2` (input ±40px) inline | **177** kemunculan | 0 — pakai kelas input bersama |
| `checkbox`/`radio` tanpa ukuran eksplisit | **9** | 0 |
| `components/ui/input` & `button` bawaan | `h-9` = **36px** | 44px di mobile |

Catatan: `components/ui/input` sudah `text-base` (16px) di mobile — benar untuk mencegah zoom iOS, tapi tingginya 36px.

## Temuan

| # | Halaman | Masalah | Penyebab | Usulan |
|---|---|---|---|---|
| 1 | Sidebar (drawer) | Label menu tidak rata kiri; item tanpa anak terdorong ke kanan, grup rata kiri | `justify-between` pada `<Link>` nav yang punya 3 anak (ikon, label, chevron) | `justify-start` + chevron `ml-auto` — **selesai PR-C (#116)** |
| 2 | Sidebar (drawer) | Baris submenu 40px, di bawah target | `min-h-10` pada varian rail | samakan `min-h-11` — **selesai PR-C (#116)** |
| 3 | Beranda semua peran | Tinggi kartu KPI tidak sama dalam satu baris (label 1 vs 2 baris) | label panjang + grid 2 kolom tanpa tinggi minimum | pendekkan label, atau `min-h` seragam per baris — **selesai PR-C (#116)** |
| 4 | Beranda semua peran | Konten terakhir menempel tepi bawah, tidak ada ruang untuk home indicator | belum ada padding `safe-area-inset-bottom` | padding bawah = `env(safe-area-inset-bottom)` — **selesai PR-C (#116)** |
| 5 | Form Buat Akun / Delegasi / Jurnal | Tinggi input ±40px, target sentuh < 44px | kelas `px-3 py-2` inline, 177 tempat | satu kelas input bersama `min-h-11` — **selesai PR-D (D1 akun/delegasi/profil/auth, D2 jurnal/laporan)** |
| 6 | Form Jurnal | Tombol "Kirim jurnal" menutup field terakhir saat digulir | bar aksi sticky tanpa padding bawah pada form | padding bawah form = tinggi bar + safe-area — **selesai PR-D D2** (`StickyActionBar`) |
| 7 | Form Jurnal | Placeholder tanggal `dd/mm/yyyy` (format Inggris) | `input[type=date]` native, tanpa petunjuk format | label/keterangan format Indonesia — **selesai PR-D D2** (keterangan format di field tanggal) |
| 8 | Tabel Delegasi | 4 filter (cari, panitia, jenis pondok, kelas) bertumpuk penuh-lebar, mendorong daftar ±4 layar ke bawah | filter dirender satu kolom tanpa pelipatan di mobile | ringkas jadi baris chip + panel "Filter" — **selesai PR-E E1** (`FilterBar` bottom-sheet <md + chip aktif/reset, form GET; diterapkan delegasi, panitia, jurnal) |
| 9 | Tabel Delegasi | Tabel butuh gulir horizontal / kolom terpotong | `<table>` mentah di 15 berkas, di luar `DataTable` | migrasi ke `DataTable` (sudah punya mode kartu < md) — **selesai PR-E E1** (lihat daftar di bawah) |
| 10 | Dialog detail jurnal | Baris aksi (Perbaiki + input alasan + Hapus) berdesakan; "Hapus" (destruktif) bersebelahan dengan aksi utama | `flex-wrap` satu baris, input alasan ikut sebaris | aksi bertumpuk penuh-lebar; destruktif dipisah — **selesai PR-E E2** (DetailDialog aksi vertikal; Jurnal/Laporan: utama penuh-lebar atas, hapus terpisah bawah + label alasan + FormAlert) |
| 11 | Dialog detail jurnal & laporan | Footer aksi menutupi isi; tidak ada ruang aman bawah | footer `sticky bottom-0` tanpa `safe-area-inset-bottom` | tambah safe-area + `scroll-padding-bottom` — **selesai PR-E E2** (footer sticky + `pb safe-area-inset-bottom` + `scroll-pb`) |
| 12 | Dialog detail jurnal & laporan | Label meta 12px | `dt` pakai `text-xs` | naikkan ke 14px — **selesai PR-E E2** (label meta `text-sm`) |
| 13 | Semua halaman | Teks 12px dipakai untuk label, badge, keterangan tabel | `text-xs` jadi default "kecil" | naikkan ke 14px sesuai standar — **selesai PR sapu-bersih** (lihat bagian sweep) |
| 14 | Semua halaman beranda (360 & 390) | Konten mulai ±60px dari kiri sementara kanan ±15px — kolom tombol hamburger ikut memakan lebar konten | header beranda menaruh hamburger di dalam baris konten, bukan di bar navigasi sendiri | top bar tipis khusus mobile (hamburger + judul halaman), konten dengan padding kiri = kanan 16px — **selesai PR-C (#116)** |

## Pemetaan ke PR berikutnya

| PR | Temuan | Status |
|---|---|---|
| B (komponen bersama + tes) | 5, 6, 10, 11, 12 — kelas input, sticky bar, dialog aksi, safe-area | Selesai (#114) untuk komponen bersama; penerapan form/dialog lanjut di PR-D/E |
| C (beranda + sidebar) | 1, 2, 3, 4, 14 | Selesai (#116) |
| D (form) | 5, 6, 7 | D1 selesai (PR #117): akun/delegasi/profil/auth. D2 selesai (PR ini): jurnal/laporan (StickyActionBar, kontrol 44px, md:grid-cols-2, text-sm, keterangan tanggal). |
| E (tabel + dialog) | 8, 9, 10, 11, 13 | E1 (tabel+filter) selesai (8,9). E2 (dialog+sisa D2) selesai untuk 10,11,12 dan 13 sebagian pada berkas yang disentuh. |

## Di luar cakupan

- Bubble "N"/"Compiling…" di kiri-bawah adalah indikator dev Next.js, bukan UI aplikasi.
- Halaman publik (beranda situs, Falak, Permohonan Guru Bantu) hanya dihitung statistik, belum diaudit visual.
- Orientasi lanskap dan tablet belum diaudit.


## PR-E E1 — migrasi tabel/filter (progres)

Dimigrasi ke `ReuiDataTable` (kartu <md, grid >=md; aksi 44px via `mobileRole:'actions'` di bawah kartu; `mobileHidden` hanya field non-keputusan):
- `modules/safari/presentation/panels/delegasi-panel.tsx` (+ `delegasi-table.tsx`, FilterBar)
- `modules/safari/presentation/panels/panitia-panel.tsx` (+ `panitia-table.tsx`, FilterBar)
- `modules/safari/presentation/panels/akun-panitia-panel.tsx` (+ `akun-panitia-table.tsx`)
- `modules/safari/presentation/panels/basecamp-panel.tsx` (+ `basecamp-table.tsx`)
- `modules/safari/presentation/components/jurnal-table.tsx` (kolom detail disembunyikan di kartu; detail via dialog)
- `app/dashboard/safari/laporan/page.tsx` (+ `laporan-table.tsx`)
- `app/dashboard/letters/page.tsx` (+ `letters-table.tsx`)
- `app/dashboard/wajib-khidmah/penugasan/page.tsx` (+ `penugasan-table.tsx`)
- `app/dashboard/wajib-khidmah/permohonan/page.tsx` (+ `permohonan-table.tsx`)
- `app/dashboard/falak/konfigurasi/page.tsx` (+ `jadwal-table.tsx`)

Sengaja tetap tabel `overflow-x-auto` (matriks lebar) + kolom pertama sticky + indikator gulir:
- `app/dashboard/matrix/page.tsx` — matriks hak akses berisi form kontrol per role/aksi (bukan daftar baris data sederhana); konversi ke kartu akan memecah struktur form. Tetap tabel dengan kolom pertama sticky + indikator gulir; evaluasi kartu/mobile khusus dijadwalkan terpisah jika dibutuhkan.
- `app/dashboard/wajib-khidmah/laporan/rekap-bulanan.tsx` — rekap kalender bulanan (matriks hari/status/jamaah); sticky kolom pertama + indikator gulir ditambah.
- `modules/safari/presentation/components/jurnal-roster.tsx` — matriks delegasi×tanggal; sticky kolom pertama + indikator gulir ditambah.

Catatan: `ReuiDataTable` kini mendukung meta `mobileLabel/mobileRole/mobileHidden` (modul-augmentation `DataGridColumnMeta`); kartu pakai `ListStagger` (maks 8, reduced motion). `FilterBar` mendukung `activeCount/activeFilters/resetHref` dan bottom sheet mobile (form GET tetap). Screenshot after PR-E E1 belum diambil di sesi ini.


## PR-E E2 — dialog mobile + sisa D2 (progres)

- `DetailDialog`: mobile bottom sheet (penuh-lebar, max-h 90dvh, sudut atas rounded-xl, handle, tombol tutup 44x44, animasi 150-250ms/motion-reduce), footer aksi sticky + safe-area + `scroll-pb`; label meta `text-sm`; fokus/ESC/restore oleh Base UI Dialog.
- Aksi dialog jurnal/laporan: aksi utama penuh-lebar di atas; destruktif dilipat di balik disclosure "Hapus…" (tertutup default, `aria-expanded`) — label "Aksi berbahaya" + input alasan (min 10) + tombol hapus hanya muncul saat dibuka, sehingga footer tertutup tetap pendek (target <= 25% tinggi layar 640px) dan aksi utama terlihat; konfirmasi/validasi tidak berubah. Penjelasan nav di footer disembunyikan di layar sempit.
- `JurnalDeleteForm` menerima prop `layout` (pola sama dengan `LaporanStatusActions`): `inline` (daftar kartu/baris — tombol "Hapus" ringkas + lipatan input, tanpa label besar, kartu tidak membengkak) dan `stacked` (footer dialog — disclosure "Hapus…").
- `FormAlert` bersama (`components/forms/form-alert.tsx`, ikon AlertCircle) dipakai ActionForm, jurnal-form, laporan-form, jurnal/laporan delete actions.
- `StickyActionBar` tidak lagi pakai `-mx-4` (mencegah meluber/overflow horizontal) — berlaku juga ke form laporan.

Sapu bersih `text-xs`/`text-[10-13px]` (grep sumber non-test, excl `components/ui/*` & `components/reui/*`): **sebelum sweep 85 baris `text-xs` (35 berkas) + 9 baris `text-[10-13px]` = 94** → **sesudah 3 baris (3 pengecualian yang diizinkan)**. Nol sisa di luar pengecualian.

## PR sapu-bersih UI mobile — selesai

Lingkup: presentasi saja (tanpa migrasi/logika/query/hak akses/nama field/dependensi baru). Branch `feat/ui-mobile-cleanup-sweep` dari `main` (setelah #122 merge).

- **Tipografi (temuan 13) — sebelum/sesudah (sumber non-test, excl `components/ui/*` & `components/reui/*`):**
  - Sebelum: **85** baris `text-xs` di **35** berkas + **9** baris `text-[10-13px]` = **94**.
  - Sesudah: **3** baris total (semua pengecualian yang diizinkan, masing-masing diberi komentar `Pengecualian UI-MOBILE-STANDAR`). **0** sisa di luar pengecualian.
  - Pengecualian (daftar lengkap, 3 baris):
    1. `components/layout/public-footer.tsx:42` — teks hak cipta footer publik (`text-xs`).
    2. `app/dashboard/matrix/page.tsx:281` — badge angka hitungan tab (`text-[11px]`).
    3. `components/dashboard/owner-dashboard-overview.tsx:283` — badge angka urutan langkah (`text-[11px]`).
  - Tidak ada pengecualian kategori lain. Label micro kalender Falak (hijriah/pasaran) dinaikkan ke `text-sm` + layout dirapikan (angka utama `text-xl sm:text-2xl`, `truncate`, tanpa `tracking-wide`).
- **Target sentuh kontrol interaktif kecil (di luar ui/reui):** 9 kontrol diubah ke `min-h-11`/`size-11` di <md (ukuran lama dipertahankan di `md:`): Falak 3 tombol ikon, prayer-time-widget 2, prayer-time-bar 4 (toggle kota + ikon lokasi). Dekoratif (tidak interaktif, dibiarkan): `app/dashboard/loading.tsx` skeleton, `components/motion/verified-mark.tsx` ikon, ikon panah kartu publik. `DetailDialog` sudah patuh (mobile 44px).
- **Footer dialog (DetailDialog):** celah gulir di bawah footer sticky diperbaiki dengan `pb-0` pada sheet mobile + menghapus `-mb-5` footer (footer sticky menempel ke tepi bawah). Perilaku buka/tutup/navigasi tidak berubah.
- **Tabel matriks (indikator gulir):** `ScrollHint` bersama (`components/data/scroll-hint.tsx`) dipakai di `app/dashboard/matrix/page.tsx` dan `app/dashboard/wajib-khidmah/laporan/rekap-bulanan.tsx`; bayangan tepi kanan + petunjuk "Geser ke samping →" (mobile) hilang saat mentok/tidak meluber. `ResizeObserver`+scroll pasif, tanpa JS berat; `motion-reduce:transition-none`.
- **Rapikan kecil:** tidak ada `scopedWhere`/`DataTable` lama. Banner error manual yang jelas dikonversi ke `FormAlert` (form/bilah aksi/auth/cross-check/permohonan-publik). `form-field`/`action-form` field-error list & `ErrorState` generik dibiarkan (bukan banner form manual).
- **Tes ditambah:** `components/data/scroll-hint.test.tsx` (tampil/hilang/mentok), `components/data/ui-mobile-sweep.test.ts` (kontrak: tanpa `text-xs` tersisa pada berkas tersentuh kecuali footer, hanya 2 `text-[11px]` badge, kontrol interaktif punya `size-11`/`min-h-11`).
