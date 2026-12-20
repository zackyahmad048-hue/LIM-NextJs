# Standar UI Mobile — Fondasi

Status: **disetujui Owner (2026-12-20)** — PR-B boleh dikerjakan.
Keputusan desain Owner (2026-12-20): ukuran dasar **14px**, kartu **border + shadow halus**, aksen **terracotta saja**; keputusan lain di §10.
Bukti audit: [`UI-MOBILE-AUDIT.md`](./UI-MOBILE-AUDIT.md) · `screenshots/before/`.

## 1. Sasaran perangkat

| Kelas | Lebar | Tinggi acuan | Catatan |
|---|---|---|---|
| Mobile kecil | 360px | 640px | Android entry-level, baseline wajib |
| Mobile standar | 390px | 844px | iPhone 12–15, ada home indicator |
| Batas bawah tablet | 768px (`md`) | — | Di bawah `md` = pola mobile (kartu, bottom sheet, 1 kolom) |

Wajib lolos di 360px tanpa gulir horizontal. Tidak ada layout khusus lanskap.

## 2. Tipografi

Skala tetap (Tailwind). Nilai di bawah 14px **dilarang** untuk teks yang dibaca pengguna.

| Peran | Kelas | Ukuran | Contoh |
|---|---|---|---|
| Judul halaman | `text-2xl` | 24px | `PageHeader` judul |
| Judul bagian | `text-base` (600) | 16px | `FormSection` / judul section |
| Judul kartu / angka KPI | `text-base` / `text-xl` | 16px / 20px | `StatCard` nilai |
| Isi, label, tombol, sel tabel | `text-sm` | **14px** | dasar semua teks |
| Isi input | `text-base` | **16px** | cegah zoom otomatis iOS |
| Keterangan pendukung | `text-sm text-muted-foreground` | 14px | help text, tanggal |
| Badge / status | `text-sm` | 14px | `StatusBadge` (`text-xs` internal dinaikkan) |

- `text-xs` (12px), `text-[10px]`, `text-[11px]` → **hapus** (193 kemunculan, 76 berkas).
- Panjang baris tidak dibatasi `max-w-prose` di mobile; jarak antar paragraf 8px.
- Jangan memakai huruf kapital + tracking lebar untuk teks isi (hanya label grup navigasi).

## 3. Spasi & layout

Skala 4px. Nilai baku:

| Keperluan | Nilai |
|---|---|
| Padding halaman (kiri/kanan) | 16px (`px-4`) |
| Jarak antar bagian/section | 24px (`space-y-6`) |
| Jarak antar field form | 16px (`space-y-4`) |
| Jarak label–input–error | 4px / 4px |
| Jarak antar elemen sentuh | ≥ 8px (`gap-2`) |
| Padding dalam kartu | 16px (`p-4`) |
| Grid KPI | 2 kolom di ≥ 360px (`grid-cols-2 gap-3`) |

Satu kolom penuh di bawah `md`: form, filter, daftar. Tidak ada dua kolom input berdampingan di < `md`.

## 4. Radius & elevasi

| Elemen | Radius | Kelas |
|---|---|---|
| Kartu / section / item daftar | `12px` | `rounded-xl` |
| Input, select, tombol | `12px` | `rounded-xl` |
| Bottom sheet (atas) | `16px` | `rounded-t-2xl` |
| Badge / chip | penuh | `rounded-full` |

Semua memakai token `--radius` di `app/globals.css`; jangan angka piksel bebas.
Elevasi (keputusan Owner): kartu = **border 1px `border-border` + `shadow-sm`**; tidak ada `shadow-md`/`shadow-lg` untuk kartu. `shadow-xl` hanya untuk dialog/sheet (`components/ui/dialog`).

## 5. Warna

- Hanya token semantik dari `app/globals.css`: `background`, `foreground`, `card`, `muted`, `border`, `primary`, `destructive`, `ring` dsb. Tidak ada hex/oklch langsung di komponen.
- **Satu aksen per layar: terracotta (`--primary`)** untuk aksi utama, link aktif, indikator menu aktif. Highlighter visual lain (ikon dekoratif, grafik) memakai `muted-foreground` / `chart-*` yang ada.
- Status memakai warna semantik yang sudah ada: sukses/hijau (jamak dipakai di beranda), `warning`/amber, `destructive` untuk gagal/hapus. Jangan menambah warna status baru.
- Teks di atas `primary` selalu `primary-foreground`; kontras minimum WCAG AA 4.5:1 untuk teks isi.
- Destruktif tidak bersebelahan dengan aksi utama: dipisah jarak atau baris sendiri.

## 6. Target sentuh

| Elemen | Minimum | Jarak |
|---|---|---|
| Tombol, link berbentuk tombol, tab, item menu, pemicu filter/akordeon | **44×44px** | ≥ 8px |
| Input, select, textarea | tinggi **44px** | ≥ 8px antar field |
| Checkbox/radio | kotak 20px + area sentuh 44px (`label` mencakup) | ≥ 8px |
| Ikon tombol (tutup, kembali, menu) | 44×44px | ≥ 8px dari elemen lain |
| Link di dalam paragraf | tinggi baris ≥ 44px tercapai lewat padding vertikal | — |

Di `md` ke atas boleh kembali ke ukuran rapat (`h-9`/`size-9`) — perilaku `DetailDialog` yang sudah memakai `[&_button]:min-h-11` di mobile adalah acuan.

**Cara mencapai 44px (disetujui Owner 2026-12-20): edit minimal `components/ui/button.tsx` dan `components/ui/input.tsx`.** Tambahkan aturan responsif di dua berkas itu (`min-h-11` di < `md`; input `text-base` di < `md`; `md:h-9 md:text-sm` mempertahankan desktop) sehingga semua pemakai mewarisi otomatis. Dipilih daripada wrapper wajib karena satu sumber untuk 236 kontrol dan 177 `px-3 py-2` inline. Ini satu-satunya pengecualian izin edit `components/ui/*`; pengecualian dicatat di AGENTS.md + ADR di PR-B. Tidak ada wrapper `FieldInput`.

## 7. Pola baku

### 7.1 Kepala halaman
`PageHeader` (sudah ada): judul `text-2xl`, keterangan `text-sm muted`, aksi. Di < `md` aksi turun ke bawah judul, lebar penuh bila tombol utama, dan tidak lebih dari satu aksi utama.

### 7.2 Section
Satu section = judul `text-base` + isi. Jarak antar section 24px. Section yang bisa dilipat (`<details>` / akordeon) hanya untuk isi panjang, bukan untuk field wajib.

### 7.3 Form
- Satu kolom. Setiap field memakai `FormField` (label, kontrol, error) dan `FormSection` (judul, help, `LEGEND_WAJIB` satu kali di atas form).
- `YaTidakField` untuk boolean (tombol Ya/Tidak ≥44px).
- Input memakai `components/ui/input` (diedit minimal di PR-B sesuai §6): lebar penuh, `min-h-11`, `text-base`, radius token. Tidak ada `px-3 py-2` inline baru (177 kemunculan lama dimigrasi di PR-D/B).
- Error di bawah field, `text-sm text-destructive`, ikut dibacakan (`aria-describedby`).
- Form panjang (Jurnal, Delegasi) memakai akordeon per kelompok dan **padding bawah** setinggi sticky bar + safe-area supaya field terakhir tidak tertutup.

### 7.4 Tabel → kartu
- Di < `md` tabel **wajib** berubah jadi daftar kartu (satu baris data = satu kartu, label: nilai). Tidak ada gulir horizontal.
- Implementasi baku (disetujui Owner 2026-12-20): **ReUI DataGrid untuk semua tabel**, lewat `ReuiDataTable` (`components/data/reui-data-table.tsx`) yang ditambah mode kartu < `md` di dalamnya. `DataTable` lama dipensiunkan dan dihapus setelah 0 pemakai.
- `<table>` mentah 17 tempat di 15 berkas dimigrasi ke `ReuiDataTable` di PR-E. Minimal satu kolom identitas (nama) dan satu status tampil di kartu.
- Baris kartu dapat diketuk ke detail; target ketuk seluruh kartu ≥ 44px.

### 7.5 Filter daftar
Di < `md` filter tidak boleh menumpuk 4 baris penuh di atas daftar. Pakai `FilterBar` (sudah ada): tombol "Filter" membuka panel, menunjukkan jumlah filter aktif. Pencarian tetap satu baris di atas.

### 7.6 Dialog → bottom sheet
- Di < `md` semua dialog menjadi **bottom sheet** menempel bawah, lebar penuh, `max-h: 90dvh`, sudut atas membulat, isi bisa digulir. Acuan: `DetailDialog`.
- Header (judul + status + tombol tutup 44px) sticky di atas; footer aksi sticky di bawah.
- Footer aksi mobile: tombol **bertumpuk penuh-lebar** (aksi utama di atas, sekunder di bawah; destruktif baris sendiri di bawah dengan jarak ≥ 8px). Input alasan ubah/hapus diletakkan di atas baris tombol, lebar penuh.
- Footer dan header yang sticky memakai padding `env(safe-area-inset-bottom)` / `inset-top`.
- Menutup sheet: tombol tutup, Escape, ketuk latar; fokus kembali ke pemicu.

### 7.7 Aksi lengket (sticky action)
- Satu aksi utama per layar (mis. "Kirim jurnal"), lebar penuh di < `md`, menempel bawah di atas `safe-area-inset-bottom`, latar `bg-background` + border atas.
- Tidak boleh menutupi field terakhir: form diberi padding bawah setara tinggi bar + 16px.
- Bar ini hanya untuk form panjang (> 1 layar); form pendek memakai tombol di akhir form.

### 7.8 Safe area & tinggi viewport
- Tinggi layar memakai `100dvh`, bukan `100vh`.
- Padding bawah halaman/sheet/bar memakai `env(safe-area-inset-bottom)`; drawer sidebar sudah memakai `env()` kiri/kanan/atas/bawah — pertahankan.
- Konten terakhir halaman wajib berjarak ≥ 16px + safe-area dari tepi bawah.

## 8. Pustaka & komponen bersama

### 8.1 ReUI (registry `@reui` di `components.json`)

- Sebelum membuat komponen baru (tabel/data-grid, badge, filter, stat, stepper, dll.), cek dulu padanannya di ReUI: `bunx shadcn@latest search @reui` atau situs reui.io. Pakai/adaptasi komponen ReUI daripada menulis dari nol. **Jangan membuat komponen baru yang sudah ada di ReUI atau shadcn.**
- Pasang lewat `bunx shadcn@latest add @reui/<nama>` ke `components/reui/`. Tunjukkan daftar komponen yang akan dipasang ke Owner sebelum memasang.
- Sesuaikan ke standar ini (44px, 14px, `rounded-xl`, token warna); gaya bawaan ReUI tidak boleh bertentangan dengan UI-MOBILE-STANDAR.
- Komponen lama yang tumpang tindih:

| Komponen lama | Keputusan | Catatan |
|---|---|---|
| `DataTable` (`components/data/data-table.tsx`) | **Ganti dengan ReUI** | Dipensiunkan; mode kartu < `md` dipindah ke `ReuiDataTable`; hapus setelah 0 pemakai (PR-E) |
| `ReuiDataTable` (`components/data/reui-data-table.tsx`) | **Tetap — dasar semua tabel** | Bungkus ReUI DataGrid; tambah mode kartu < `md`, 44px, `rounded-xl` |
| `StatusBadge` (`components/data/status-badge.tsx`) | **Bungkus** | API domain (`neutral/info/success/warning/danger/muted`) dipertahankan, render `components/reui/badge` |
| `Badge` (`components/reui/badge.tsx`) | **Pakai sebagai dasar** | Tidak dipanggil langsung dari halaman; lewat `StatusBadge` atau varian non-status |
| `FilterBar` | **Tetap** | Sudah punya pelipatan mobile; komponen filter ReUI boleh dipakai di dalam panelnya |
| `StatCard` | **Tetap** | Kartu KPI; border + `shadow-sm` sesuai §4 |
| `DetailDialog` | **Tetap** | Bottom sheet mobile; primitif dialog yang ada |

### 8.2 Motion (motion.dev)

- **Status paket:** `motion` (impor `from "motion/react"`) sudah menggantikan `framer-motion` — dokumentasi resmi motion.dev menyebut "Motion for React (previously Framer Motion)" dengan instalasi `motion` dan impor `motion/react`. Repo masih memakai `framer-motion` ^12 di 27 berkas non-tes. Usulan: **PR migrasi kecil terpisah** — ganti dependency `framer-motion` → `motion` dan impor `"framer-motion"` → `"motion/react"` di 27 berkas, tanpa ubah perilaku; jangan campur dua paket.
- Semua animasi lewat `components/motion/*` (`Reveal`, `RevealUp`, `SectionReveal`, `Stagger`, `PageFade`, `AnimatedText`, `VerifiedMark`) + `MotionProvider` dengan `reducedMotion="user"`. Tidak ada animasi langsung di halaman/kartu/grafik; impor `framer-motion`/`motion` di luar `components/motion/*` dipindah ke wrapper di PR-B/C/D.
- Aturan mobile: durasi **150–250 ms**; hanya `transform`/`opacity` (tanpa animasi `width`/`height`/`top`); stagger **maks 40 ms per item** dan **maks 8 item**; bottom sheet dan drawer memakai spring ringan; hormati `prefers-reduced-motion`.
- Komponen motion baru yang dibutuhkan di PR-B (tanpa kode):

| Komponen | Props kunci | Kegunaan |
|---|---|---|
| `SheetTransition` | `open`, `children`, `side?` (`bottom` \| `right`) | Masuk/keluar bottom sheet & drawer, spring ringan, hormat reduced-motion |
| `ListStagger` | `children`, `maxItems?` (default 8), `step?` (≤ 40 ms) | Stagger daftar/kartu; item setelah 8 tampil tanpa animasi |

### 8.3 Komponen bersama lain

Nama + props. Yang berstatus "ada" dipakai apa adanya; yang "baru" dibuat di PR-B beserta tes. `components/ui/*` hanya boleh disentuh sesuai pengecualian §6.

| Komponen | Props kunci | Status |
|---|---|---|
| `PageHeader` | `title`, `description?`, `actions?` | ada — `components/layout/page-header.tsx`; sesuaikan tumpukan aksi di mobile |
| `FormSection` | `title`, `help?`, `className?`, `children` | ada — `components/forms/form-section.tsx` |
| `LEGEND_WAJIB` | konstanta teks | ada — `components/forms/form-section.tsx` |
| `FormField` | `label`, `name`, `children`, `errors?`, `required?` | ada — `components/forms/form-field.tsx`; error `text-sm` |
| `YaTidakField` | `name`, `label`, `value`, `onChange`, `required?` | ada — `components/forms/ya-tidak-field.tsx` |
| `ActionForm` | `action`, `children`, `submitLabel`, `error?` | ada — `components/forms/action-form.tsx` |
| `ConfirmActionForm` | aksi konfirmasi (hapus/batal) | ada — `components/forms/confirm-action-form.tsx` |
| `FilterBar` | `children`, `className?`, `panelClassName?` | ada — `components/data/filter-bar.tsx`; wajib dipakai untuk semua daftar berfilter |
| `DetailDialog` | `open`, `onOpenChange`, `title`, `description?`, `status?`, `meta?`, `actions?`, `navigation?`, `className?` | ada — `components/data/detail-dialog.tsx`; tambah safe-area footer, `dt` `text-sm`, aksi bertumpuk |
| `StatCard` | `title`, `value`, `trend?`, `trendData?`, `trendColor?`, `icon?`, `className?` | ada — `components/dashboard/stat-card.tsx`; kartu `rounded-xl border shadow-sm`, tinggi seragam |
| `StatusBadge` | `label`, `variant?`, `className?` | ada — `components/data/status-badge.tsx`; teks 14px, render `components/reui/badge` (dibungkus) |
| `EmptyState` | `title`, `description?`, `action?` | ada — `components/data/states.tsx` |
| `ErrorState` | `description?` | ada — `components/data/states.tsx` |
| `BerandaBlock` (error boundary) | `children` | ada — `components/dashboard/beranda-block.tsx` |
| `StickyActionBar` | `children`, `className?` | **baru** — satu bar aksi bawah: `pb-[env(safe-area-inset-bottom)]`, border atas, latar `background` |

## 9. Batasan PR lanjutan

- PR-B: komponen bersama + tes (Vitest), termasuk edit minimal `components/ui/button.tsx` & `components/ui/input.tsx` (§6) dan komponen motion baru (§8.2). Catat pengecualian edit `components/ui/*` di AGENTS.md + ADR.
- PR-C: beranda per peran + sidebar (termasuk top bar tipis temuan 14). PR-D: form. PR-E: tabel (migrasi ke ReUI DataGrid) + dialog.
- Tiap PR: `bun run lint && bun run typecheck && bun run test` hijau; screenshot sesudah di `docs/frontend/screenshots/after/` pada 360 & 390.
- Tidak ada migrasi database, tidak ada `bun run build`/`db push` ke produksi. Edit `components/ui/*` hanya pada `button.tsx` & `input.tsx` (pengecualian §6).
- Semua tabel baru/ migrasi memakai ReUI DataGrid; tidak menulis komponen baru yang sudah ada di ReUI/shadcn.

## 10. Keputusan (disetujui Owner, 2026-12-20)

- Badge/status: teks **14px**, tanpa pengecualian 12px — badge boleh lebih tinggi.
- Elevasi: `shadow-sm` **hanya untuk kartu**; dialog tetap `shadow-xl`. Tidak ada `shadow-md`/`shadow-lg`.
- Input: radius **`rounded-xl`** (diselaraskan lewat edit minimal `components/ui/input`, bukan `rounded-3xl` pill).
- Target 44px: **edit minimal `components/ui/button` & `components/ui/input`**; tanpa wrapper `FieldInput`.
- Tabel: **ReUI DataGrid untuk semua** melalui `ReuiDataTable` (+ mode kartu < `md`); `DataTable` lama dipensiunkan.
- Motion: usulkan migrasi terpisah `framer-motion` → `motion` (`motion/react`); semua animasi lewat `components/motion/*`; komponen baru `SheetTransition` dan `ListStagger`.
