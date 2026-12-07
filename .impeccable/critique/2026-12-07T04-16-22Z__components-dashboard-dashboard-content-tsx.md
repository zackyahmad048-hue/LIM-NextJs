---
target: penataan admin dashboard yang berantakan
total_score: 20
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 1
target_identity: "file:/home/linux/LIM-NextJs/components/dashboard/dashboard-content.tsx"
target_fingerprint: "sha256:153df41a2da4f396e33c19feb9331b61e501a88136df84775577adc63daff0ec"
target_path: /home/linux/LIM-NextJs/components/dashboard/dashboard-content.tsx
timestamp: 2026-12-07T04-16-22Z
slug: components-dashboard-dashboard-content-tsx
closed: true
---
## Design Health Score

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 2 | Angka tanpa "terakhir diperbarui"; tidak ada sinyal kesegaran data |
| 2 | Match system / real world | 3 | Bahasa Indonesia + Hijri cocok, tapi jadwal shalat sejajar dengan antrean kerja |
| 3 | User control and freedom | 2 | Panel tidak bisa difilter/ditutup; tidak ada undo/personaliasi |
| 4 | Consistency and standards | 3 | Kartu konsisten sampai-sampai hilang hierarki; Falak disarangkan di CMS |
| 5 | Error prevention | 2 | Banner kpiError tanpa retry; empty state generik |
| 6 | Recognition rather than recall | 2 | StatusBadge selalu warning, apa pun statusnya |
| 7 | Flexibility and efficiency | 2 | Tidak ada shortcut keyboard; delapan kartu modul setara |
| 8 | Aesthetic and minimalist design | 2 | Foto + blur + gradien + motion di semua elemen |
| 9 | Error recovery | 1 | Error state buntu, tanpa jalan pemulihan |
| 10 | Help and documentation | 1 | Tanpa onboarding; tooltip hanya di nav |
| Total | | 20/40 | Acceptable (batas bawah) |

Beban kognitif: 5 dari 8 item gagal — tanpa fokus tunggal, 8 opsi setara di satu keputusan, tanpa progressive disclosure, tidak bisa dipindai dalam 5 detik, empty state tidak bisa ditindaklanjuti.

## Design Specificity Verdict

Penilaian A (tanpa melihat detector): shell admin generik. Setiap kartu memakai rounded-2xl border-white/45 bg-card/45 backdrop-blur-[12px] yang sama — StatCard, ModuleCard, LetterFlow, PrayerSchedule, ProgramCard. KPI, program, modul, dan antrean punya bobot visual identik. Identitas LIM hanya hidup di teks, bukan di bentuk. Produk admin lain bisa memakainya apa adanya.

Scan deterministik B: impeccable detect --json components/dashboard → 0 temuan, exit 0, tanpa rule/lokasi. Markup bersih secara mekanis, tetapi detector tidak menangkap hierarki, beban kognitif, atau narasi.

Overlay visual: tidak tersedia. Tidak ada server di localhost:3000 (HTTP 000), dashboard membutuhkan sesi + DB. Tidak ada injeksi script.

## Overall Impression

Data nyata dan role-awareness sudah kuat, tetapi halaman belum mengambil keputusan: apa yang paling penting? Peluang terbesarnya adalah menjadikan antrean tugas sebagai satu fokus, lalu membuat segalanya lebih tenang di sekitarnya.

## What's Working

1. Filter modul berbasis role konsisten antara sidebar dan konten (canAccessModule).
2. Empty state jujur — panel antrean, alur surat, dan jadwal kembali null saat tidak ada data, bukan angka palsu.
3. Fondasi aksesibilitas ada: aria-label, role=alert, focus ring, reduceMotion, tanggal Masehi + Hijri.

## Priority Issues

[P0] Antrean tugas terkubur di bawah — TaskQueuePanel berada paling bawah setelah KPI, Program lapangan, kartu kanan, dan grid modul. Tugas utama pengguna menjadi penutup halaman setelah scroll panjang. Fix: pindahkan antrean ke panel pertama sebagai "Aksi hari ini", turunkan KPI/program. Command: layout.

[P1] Kartu identik dan konten ganda — semua panel memakai satu gaya kartu; ProgramLapanganSection mengulang empat modul yang sudah ada di grid Modul. Delapan kartu modul melewati batas working memory. Fix: hapus duplikasi atau jadikan ringkasan satu baris; urutkan modul menurut urgensi. Command: distill.

[P2] Motion dan dekorasi di mana-mana — foto latar, blur, gradien, dan stagger motion di hampir tiap elemen. Fix: ratakan latar, simpan motion hanya untuk aksi pengguna. Command: quieter.

[P3] Warna status menyesatkan — StatusBadge variant=warning dipakai untuk semua baris antrean. Fix: petakan variant dari status nyata. Command: colorize.

[P3] Teks putih hardcode dan tidak ada skip link — main memakai text-white di atas foto; target Buka hanya px-2 py-1. Fix: warna dari tema, skip navigation, target ≥44px. Command: typeset.

## Persona Red Flags

Alex (power user): antrean di bawah halaman, delapan kartu modul setara, tanpa shortcut — harus memindai ulang tiap kunjungan.

Jordan (first-timer): "Konsol Pusat" tidak menjelaskan langkah pertama; KPI, jadwal, alur surat, dan delapan modul muncul bersamaan tanpa titik masuk.

Sam (a11y): text-white hardcode di atas foto berisiko kontras, tidak ada skip link, tombol Buka kecil, status disampaikan hanya lewat warna yang sama.

## Minor Observations

- Safari Ramadan dan Pesantren Ramadan muncul dua kali di nav: sub-item Database dan item Program; Falak disarangkan di bawah CMS.
- Tidak ada sinyal terakhir diperbarui pada angka KPI maupun antrean.
- kpiError hanya menampilkan pesan, tanpa retry atau petunjuk.
- Kartu jadwal shalat sejajar dengan antrean kerja dan relevansinya turun di luar Ramadan.
- Teks kosong tidak mengundang aksi.

## Questions to Consider

1. Mengapa jadwal shalat berbagi bobot visual dengan alur surat di dashboard operasional — dan apakah itu masih masuk akal di luar Ramadan?
2. Sidebar sudah memberi badge taskQueue pada Ringkasan; mana sumber kebenaran — badge atau panel di bawah halaman?
3. Jika semua kartu identik dan beranimasi, seperti apa rupa "penting" di layar ini?
