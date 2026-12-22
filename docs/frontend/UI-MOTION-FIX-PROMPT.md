# Prompt: Perbaikan UI/UX, Motion, Layout — Situs Publik & Dashboard LIM

## Peran dan batas
Kamu mengerjakan repo LIM-NextJs (Next.js 16, React 19, Tailwind 4, motion 12) dari `main` terbaru.
- Baca dan patuhi AGENTS.md, docs/frontend, serta skill antislop. Cek docs Next.js di node_modules atau Context7; jangan menebak.
- Hanya UI/UX, motion, layout. Jangan ubah backend, Prisma, server action, RBAC, atau aturan bisnis.
- Pakai token tema dan komponen yang sudah ada. Jangan tambah library tanpa izin.

## Target
- Layar: 360, 390, 430 (mobile), 768, 820, 1024 (tablet, portrait + landscape), 1280, 1440, 1920 (desktop).
- Sistem: Windows, Linux, macOS, Android, iOS/iPadOS.
- Browser: Chrome, Edge, Firefox, Safari. Minimum Safari 16.4 (batas Tailwind 4).

## Gejala yang dilaporkan
Di macOS, Safari maupun Chrome: motion, fade, dan animasi lain tidak jalan.
Dugaan utama: pengaturan sistem Reduce Motion aktif (berlaku di semua browser, dan kode sengaja mengurangi animasi). Verifikasi dulu nilai `matchMedia('(prefers-reduced-motion: reduce)').matches` di Mac tersebut. Jika `false`, cari penyebab lain (console, hydration) sebelum mengubah animasi.

## Fase 0 — Reproduksi dulu (jangan ubah kode)
1. Tambah project Playwright `webkit`, `firefox`, iPhone, iPad, dan Android (sekarang hanya Desktop Chrome).
2. Jalankan semua rute publik dan dashboard per role. Ulangi dengan `reducedMotion: 'reduce'`.
3. Catat error console, hydration mismatch, layar kosong, elemen tak bisa diklik, overflow horizontal.
4. Laporkan tabel: rute, perangkat, gejala, penyebab, file. WebKit Playwright bukan Safari asli, jadi tandai hal yang perlu dicek di Mac/iPhone fisik.

## Fase 1 — Perbaiki temuan yang sudah diketahui
1. `components/motion/page-fade.tsx` (dipakai publik dan dashboard): overlay `fixed inset-0 z-[70]` dirender server dengan opacity 1. Halaman tertutup sampai JS jalan, dan tetap tertutup jika JS gagal (`noscript` tidak mencakup overlay). Hapus overlay; konten harus terlihat tanpa JS.
2. File yang sama: `useReducedMotion()` mengubah struktur DOM antara server dan klien. Ini berisiko hydration mismatch pada perangkat dengan Reduce Motion aktif. Buat markup identik.
3. `viewportFit: 'cover'` tidak ditemukan, sehingga `env(safe-area-inset-*)` di iOS bernilai 0. Tambahkan export `viewport` di `app/layout.tsx`, lalu cek notch dan home indicator, termasuk navbar publik.
4. `app/(public)/layout.tsx` memakai `min-h-screen`; ganti `min-h-dvh`.
5. Konten yang awalnya `opacity: 0` (`section-reveal`, `reveal`, `animated-text`) tidak boleh hilang jika observer atau JS gagal. Timing `SectionReveal` mengikuti Fase 3.
6. Marquee hanya berhenti saat hover; pastikan nyaman di layar sentuh.

## Fase 2 — Layout dan UX
- Publik: hierarki jelas, grid 1/2/3 kolom, lebar baca 65–75 karakter, navbar dan menu mobile rapi.
- Dashboard: sidebar penuh di desktop, ringkas atau drawer di tablet, drawer di mobile. Kelompokkan menu per modul, konsistenkan tipografi, jarak, kartu; kurangi efek kaca.
- Tabel: kolom prioritas atau tampilan kartu di mobile, tanpa scroll horizontal halaman.
- Form: input minimal 16px di mobile (mencegah zoom iOS), target sentuh 44px, cek `input type="date"` di Safari iOS/macOS.
- State loading, kosong, error, dan fokus keyboard tersedia. Pintasan mendukung Ctrl dan Cmd. Tidak ada fungsi yang hanya bisa lewat hover.

## Fase 3 — Motion (profesional, halus, seragam)
Spesifikasi, simpan sebagai token di satu file (`components/motion/`):
- Durasi 500 ms, easing `easeInOut`.
- Semua blok (hero, section, kartu, panel, tabel) masuk dari bawah: `opacity 0 → 1`, `y 24 → 0`.
- `delayChildren` 300 ms, lalu `staggerChildren` 100 ms. Delay 300 ms tidak diulang di tiap blok bersarang.
- Stagger maksimal 6 item; item berikutnya muncul bersamaan. Baris tabel tidak di-stagger satu per satu.
- Blok di bawah layar dianimasikan saat terlihat, sekali saja.
- Transisi rute: fade + naik 500 ms, tanpa overlay dan tanpa delay 300 ms tambahan. Sidebar dan navbar diam.
- Drawer, dialog, dropdown, accordion: 500 ms `easeInOut`, keluar juga beranimasi.
- Hover dan tekan tombol tetap 150–200 ms agar terasa responsif.
- Hanya `transform` dan `opacity`. Satukan `Reveal`, `RevealUp`, `SectionReveal`, `Stagger`, `ListStagger` ke token yang sama; hapus duplikat dan nilai durasi yang ditulis langsung.

### Reduce Motion (penting untuk Mac)
Jika `prefers-reduced-motion: reduce`, jangan matikan semuanya. Hilangkan gerak posisi, skala, dan marquee, tetapi pertahankan fade 500 ms dengan stagger. `RevealUp` (`initial={false}`) dan `PageFade` saat ini mematikan fade; perbaiki. Markup server dan klien harus identik.

## Selesai jika
- `typecheck`, `lint`, `test`, `build`, dan e2e semua project lulus.
- Ada screenshot sebelum/sesudah pada 390, 820, 1440 (terang dan gelap).
- Lighthouse aksesibilitas minimal 95.
- Satu PR per fase. Laporkan apa yang belum diuji di perangkat asli.