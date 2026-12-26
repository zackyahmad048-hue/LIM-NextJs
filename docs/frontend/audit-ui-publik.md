# Audit UI Publik — Halaman Publik LIM

Status: draft — menunggu persetujuan Owner sebelum implementasi.
Tanggal: 2026-12-26

## Ruang lingkup

Hanya halaman publik (`app/(public)/**`, `components/layout/public-*`, `components/widgets/*`). Dashboard tidak diubah.

Halaman publik (8):
1. `/` — Beranda (hero, layanan publik, pita logo, artikel terbaru)
2. `/artikel` — Daftar artikel
3. `/artikel/[slug]` — Detail artikel
4. `/falak` — Jadwal shalat publik
5. `/verifikasi` — Form verifikasi surat
6. `/verifikasi/[kode]` — Hasil verifikasi
7. `/tentang` — Tentang LIM
8. `/permohonan-guru-bantu` — Form permohonan guru bantu

Komponen yang disentang:
- `components/layout/public-navbar.tsx`
- `components/layout/public-fullscreen-menu.tsx`
- `components/layout/public-footer.tsx`
- `components/widgets/prayer-time-bar.tsx` (+ alias PrayerTimeBar)
- `components/widgets/prayer-time-widget.tsx`
- `components/widgets/unit-logo-marquee.tsx`
- `components/widgets/theme-toggle.tsx`
- `components/widgets/mode-toggle.tsx`
- `components/motion/section-reveal.tsx`
- `components/motion/reveal-up.tsx`

Standar rujukan: **Standar Publik** (bagian 2, ini dokumen), bukan UI-MOBILE-STANDAR.md (tersebut untuk dashboard).

---

## Standar Publik (baru, untuk halaman publik)

| Aspek | Spesifikasi |
|-------|-------------|
| Tipografi judul halaman | `text-3xl`–`text-4xl`, font-semibold, tracking-tight |
| Tipografi judul bagian | `text-lg`–`text-xl`, font-semibold |
| Teks isi | `text-base` minimal (16px), leading-relaxed |
| Label / keterangan | `text-sm` (14px) |
| Jarak antar section | `py-12`–`py-16` (mobile), `py-20`–`py-28` (desktop) |
| Target sentuh | ≥ 44×44px (`min-h-11 min-w-11` dari button base) |
| Kontras teks | WCAG AA 4.5:1 minimum untuk teks isi |
| Animasi loop | Diizinkan hanya transform/opacity, biaya rendah, dibungkus `prefers-reduced-motion: no-preference`. `hero-float` dan marquee sudah memenuhi. |
| Animasi masuk | Hanya transform + opacity, lewat `components/motion/*`, pakai MOTION tokens |

---

## Temuan per halaman (dengan bukti / label)

Label: `[kode]` = hanya dibaca dari kode (belum diverifikasi render); `[terukur]` = hasil render/pengukuran nyata; `[suspected]` = perlu verifikasi browser. Halaman 6–8 belum diuji di render.

Dugaan **[suspected]** tidak boleh masuk ke rencana implementasi sebelum diverifikasi.

### 1. Beranda (`/`)

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| 1 | Heading hero clamp benar 40px di 375px (bukan 23,4px) | `page.tsx:100` | `clamp(2.5rem, 6.5vw, 4.5rem)`: 6,5vw × 375 = 24,4px → clamp ke 2,5rem = 40px; 768px ≈ 50px; 1280px = 72px (cap 4,5rem) | [kode] Tidak perlu diubah — ukuran sudah memadai. Verifikasi baris judul di render sebenarnya. |
| 2 | Spasi antar section tidak konsisten | `page.tsx:86,138,174,181` | Hero `pt-36 pb-20`; layanan `py-20`; pita `py-6`; artikel `py-20` | [suspected] Perlu screenshot render untuk mengonfirmasi visual gap. Jika dikonfirmasi, seragamkan menurut Standar Publik. |
| 3 | `transition-all` pada kartu artikel (3 lokasi) | `page.tsx:45, 156, 162` | Baris 45: `transition-all duration-300` pada card layanan. Baris 156: `transition-all duration-300` pada card artikel. Baris 162: `transition-all duration-300` pada ikon rotasi. Efek hover adalah translate/border-shadow/rotate → **repaint**, bukan re-layout. | [kode] Ganti setiap `transition-all duration-300` menjadi `transition-[transform,box-shadow,border-color,opacity] duration-300`. Hapus `transition-all`. |
| 4 | Negative margin hero `-mt-24` / `sm:-mt-28` | `page.tsx:86` | Sengaja untuk overlap navbar (didukung `pt-24 sm:pt-28` di layout.tsx:41) | [kode] Tidak perlu diubah — sudah didukung layout. |
| 5 | Hero background `hero-float` 20s infinite | `globals.css` | Keyframes `hero-float` 20s ease-in-out infinite | [kode] Sudah dibungkus `prefers-reduced-motion: no-preference`. Verifikasi render di dark/light. |

### 2. Navbar Publik (`public-navbar.tsx`)

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| 1 | Durasi transisi scroll 500ms | `public-navbar.tsx:42,52` | `motion-safe:duration-500` pada `top`/`padding` dan properti container | [kode] 500ms adalah nilai kode. Alasan ubah harus visual/terukur (bukan standar dashboard). |
| 2 | Navbar fixed tanpa padding-top kompensasi | `layout.tsx:41` | `main className="flex-1 pt-24 sm:pt-28"` — kompensasi SUDAH ADA | [kode] Tidak ada masalah. |
| 3 | Tombol "Masuk" tersembunyi di mobile | `public-navbar.tsx:114-125` | `hidden md:flex` — sengaja, tersedia di menu fullscreen | [kode] Sengaja per desain. Tidak perlu diubah. |

### 3. Fullscreen Menu (`public-fullscreen-menu.tsx`)

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| 1 | Link navigasi `text-3xl` | `public-fullscreen-menu.tsx:185` | `text-3xl font-medium min-h-[56px]` | [kode] Spesifikasi Owner (300ms easeInOut, stagger 0.03, ukuran menu). Tidak ada rekomendasi ubah ukuran teks. |
| 2 | Perilaku motion menu | `public-fullscreen-menu.tsx:117-120` | `MENU_MOTION_DURATION = 0.3`, `MENU_STAGGER_CHILDREN = 0.03` | [kode] Sudah sesuai keputusan Owner. Tidak diubah. |

### 4. Artikel Daftar (`/artikel`)

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| 1 | Tanpa SectionReveal animasi | `artikel/page.tsx` | Tidak ada impor SectionReveal/Reveal | [kode] Halaman statis tanpa reveal, berbeda dengan beranda. |
| 2 | Hanya 1 kolom di semua lebar | `artikel/page.tsx:15` | `divide-y` list tunggal | [suspected] Di desktop (1280px) potensi 2 kolom untuk hemat ruang vertikal, perlu verifikasi render. |

### 5. Detail Artikel (`/artikel/[slug]`)

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| 1 | Konten `whitespace-pre-wrap` tanpa sanitasi | `artikel/[slug]/page.tsx:23` | Komentar menyebut DOMPurify tetapi konten render sebagai teks (React escape otomatis) | [kode] Tidak ada risiko XSS saat ini karena React escape. Sanitasi hanya diperlukan jika rich text editor diaktifkan nanti. |
| 2 | Navigasi balik hanya teks link | `artikel/[slug]/page.tsx:33-39` | Hanya link "Semua artikel" + panah | [suspected] Breadcrumbs/hierarki visual dapat ditambahkan untuk konsistensi. |

### 6. Jadwal Shalat (`/falak`) — belum diuji di render

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| — | Tidak ada masalah visual signifikan | `falak/page.tsx` | Menggunakan `PrayerTimeBar` varian lengkap | [kode] Tidak perlu tindakan. |

### 7. Verifikasi Surat (`/verifikasi`) — belum diuji di render

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| — | Tidak ada masalah visual signifikan | `verifikasi/page.tsx` | Input `font-mono text-base` (16px, iOS no-zoom OK) | [kode] Tidak perlu tindakan. |

### 8. Hasil Verifikasi (`/verifikasi/[kode]`) — belum diuji di render

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| — | Tidak ada masalah visual signifikan | `verifikasi/[kode]/page.tsx` | Pakai StatusBadge, VerifiedMark, layout bersih | [kode] Tidak perlu tindakan. |

### 9. Tentang (`/tentang`)

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| 1 | `RevealUp` delay pada paragraf statis | `tentang/page.tsx:25` | `RevealUp delay={0.1}` pada paragraf pengantar | [kode] Spek Owner: semua blok muncul dari bawah lewat token MOTION. Jangan hapus RevealUp — samakan nilainya `delay` dengan token MOTION (bukan konstanta 0,1). |

### 10. Permohonan Guru Bantu (`/permohonan-guru-bantu`)

| # | Temuan | Lokasi | Bukti | Tindakan |
|---|--------|--------|-------|----------|
| 1 | Sidebar "Siapkan dulu" kontras rendah | `permohonan-guru-bantu/page.tsx:32` | `bg-muted/40` — dapat sulit dibaca di dark mode | [suspected] Perlu verifikasi kontras WCAG AA di render sebenarnya. |
| 2 | Form disembunyikan di balik `PermohonanForm` | `permohonan-guru-bantu/page.tsx:48` | Komponen form terpisah | [suspected] Tidak dapat dievaluasi tanpa membuka komponen form. |

---

## Komponen Widget — Audit

| Komponen | Masalah | Bukti | Tindakan |
|----------|---------|-------|----------|
| `prayer-time-bar.tsx` | `animate-spin` Loader2 saat deteksi lokasi (2 lokasi) | Baris 356 dan 513 | [kode] Animasi loop, tambahkan `motion-reduce:animate-none` pada kedua Loader2 agar patuh Standar Publik animasi loop. |
| `prayer-time-bar.tsx` hero variant | Sudah bagus — latar chart-2, jam besar, hitung mundur | Baris 309-468 | [kode] Tidak perlu tindakan. |
| `prayer-time-widget.tsx` | Duplikasi logika dengan prayer-time-bar | ~300 baris, logika serupa | [suspected] Pertimbangkan konsolidasi (di luar scope PR ini). |
| `unit-logo-marquee.tsx` | Mask-image dapat memotong logo di layar lebar | Baris 59 | [suspected] Perlu verifikasi render di 1280px. |
| `theme-toggle.tsx` | Tombol ikon `size-4` (16px) | Baris 27, 42 | [kode] Button base `min-h-11 min-w-11` (44px) menutupi ikon kecil. Target sentuh OK. |
| `mode-toggle.tsx` | Tombol pilihan `py-2` (~40px) | Baris 37 | [kode] Button base `min-h-11` = 44px. Target sentuh OK. |

---

## Komponen Layout — Audit

| Komponen | Masalah | Bukti | Tindakan |
|----------|---------|-------|----------|
| `public-navbar.tsx` | Durasi transisi 500ms | Baris 42, 52 | [kode] Nilai kode. Alasan ubah harus visual/terukur. |
| `public-fullscreen-menu.tsx` | `text-3xl` menu mobile | Baris 185 | [kode] Spesifikasi Owner. Tidak diubah. |
| `public-footer.tsx` | Teks copyright `text-xs` | Baris 41 | [kode] Pengecualian Standar Publik untuk footer publik. Biarkan. |

---

## Catatan scope PR ini

Hanya perubahan berikut yang dikerjakan dalam PR ini (Area A — Beranda + terkait):
1. `app/(public)/page.tsx` baris 45, 156, 162: `transition-all duration-300` → `transition-[transform,box-shadow,border-color,opacity] duration-300` (baris 162 ikon: `transition-[transform,background-color,color]`).
2. `components/widgets/prayer-time-bar.tsx` baris 356 dan 513: tambah `motion-reduce:animate-none` pada kedua Loader2.
3. `app/(public)/tentang/page.tsx:25`: `delay={0.1}` → `delay={MOTION.staggerChildren}` (token tidak diubah).
4. `app/(public)/artikel/page.tsx`: daftar artikel dibungkus `ListStagger as="ul"` (maks 6 item, stagger token `MOTION.staggerChildren`).

Tidak ada perubahan `components/ui/*`, `motion-tokens.ts`, menu fullscreen, skema, atau CI. Tidak memasang dependensi baru.

---

## Rekomendasi ReUI dan Motion.dev per Halaman

ReUI (`@reui`) sudah terdaftar di `components.json` sebagai registry `https://reui.io/r/{style}/{name}.json`. Pemasangan via shadcn CLI menyalin sumber ke direktori proyek (target: `components/reui/`), tanpa menyentuh `components/ui/*`, tanpa dependensi runtime pada ReUI, dan tanpa vendor lock-in. Komponen gratis: 1.265 shadcn/ui + 27 primitif ReUI (Data Grid, Event Calendar, Gantt, Kanban, Filters, Alert, Badge, Stepper, Tree, Autocomplete, Phone Input, Number Field, Date Selector, Rating, Timeline, Scrollspy, Sortable, Icon Stack, Frame). Semua berbasis Base UI/Radix, WCAG-ARIA, dark-mode siap lewat token shadcn (`--background`, `--foreground`, `--primary`).

| Halaman | Komponen / Efek | Alasan | Dampak bundel | Cara pasang |
|---------|-----------------|--------|---------------|-------------|
| Beranda | `SectionReveal` (sudah ada di `components/motion/`) | Reveal section saat load | 0 (sudah dalam proyek) | Tidak perlu install. Pakai MOTION tokens, jangan tambah animasi loop. |
| Beranda | `ListStagger` (sudah ada di `components/motion/`) | Artikel terbaru reveal bertahap | 0 (sudah dalam proyek) | Maks 6 item, stagger 0,08s. |
| Artikel daftar | `SectionReveal` | Konsistensi dengan beranda | 0 (sudah dalam proyek) | Tambahkan reveal pada daftar artikel. |
| Artikel detail | `PageFade` (sudah ada di `components/motion/`) | Transisi halaman | 0 (sudah dalam proyek) | Sudah tersedia. |
| Navbar | Tidak ada | — | 0 | Tidak perlu komponen baru. |
| Fullscreen menu | Tidak ada | — | 0 | Sudah pakai `staggerContainerVariants` + `motion.div`. |
| Semua halaman | `motion/react` | Sudah terpasang | Perkiraan ~37 kb gzip (harus diukur dengan `next build` + bundle analyzer) | Sudah dalam bundle project. Jangan tambah dependensi animasi lain. |
| Semua halaman | ReUI `@reui/*` | Belum terpasang | Perlu pengecekan Owner | Hanya bila komponen ReUI lebih baik dari yang ada di `components/motion/` atau `components/ui/`. Jangan buat duplikasi. Install ke `components/reui/` lewat shadcn CLI dengan registry `@reui`. |

**Catatan bundel:** nilai ~37 kb gzip untuk `motion/react` adalah perkiraan, bukan pengukuran. Ukur dengan `bunx next build` + bundle analyzer setelah persetujuan Owner. `@reui/*` belum terpasang, butuh keputusan Owner sebelum ditambahkan. `shadcn/ui`: sudah ada di project, biaya bundel nol tambahan.

---

## Verifikasi yang telah dilakukan (PR Area A)

- `bunx eslint .` — 0 error
- `bunx vitest run` — 135 file / 840 tes lulus
- `bunx tsc --noEmit` — 0 error
- `bunx next build` — Compiled successfully (hanya verifikasi, DILARANG `bun run build` karena jalankan migrate deploy)
- `bunx playwright test --project=chromium` (public-menu, smoke, falak) — 19 passed
- Tangkapan layar diambil: `docs/frontend/screenshots/before/{light,dark}/{375,768,1280}/{beranda,artikel,falak,verifikasi,tentang,permohonan-guru-bantu}.png` (tanpa data pribadi)

---

## Tangkapan Layar

Telah diambil di `docs/frontend/screenshots/before/{light,dark}/{375,768,1280}/{beranda,artikel,falak,verifikasi,tentang,permohonan-guru-bantu}.png` — 36 file, tanpa data pribadi.