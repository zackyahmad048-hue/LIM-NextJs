# Permintaan Izin — Tabel Ijtimak & Data Terkait Lajnah Falakiyah Ma'had 'Aly Lirboyo

## Latar belakang
LIM Digital Platform ingin menampilkan jadwal shalat dan kalender Hijriyah di halaman publik
(`/falak`). Sekarang waktu shalat berasal dari API Digital Falak milik LIM (data eksternal,
tidak milik Lajnah Falakiyah). Untuk kemandirian dan cadangan offline, kami ingin memakai:

1. **Tabel Ijtimak resmi Lajnah Falakiyah Ma'had 'Aly Lirboyo** (rentang 1440H–1500H),
   waktu ijtimak akhir bulan (WIB).
2. **Data koordinat kecamatan** (jika diperlukan untuk lokasi publik).
3. (Opsional) Referensi engine hisab offline milik Lajnah Falakiyah sebagai fallback.

## Isi permintaan
Kami meminta izin tertulis untuk:

| Apa | Di mana dipakai di LIM | Sumber |
|-----|------------------------|--------|
| Tabel ijtimak resmi (data waktu ijtimak per bulan Hijriah) | Halaman publik /falak & kalender Hijriah | Lajnah Falakiyah Ma'had 'Aly Lirboyo |
| Data koordinat kecamatan (untuk default lokasi pencarian) | Pemilihan lokasi pengguna | Data koordinat Lajnah Falakiyah |
| Referensi engine hisab offline (dokumentasi rumus saja) | Cadangan waktu shalat saat API tidak tersedia | Lajnah Falakiyah Ma'had 'Aly Lirboyo |

## Keterangan hak cipta yang akan dipasang (setelah izin)
Seluruh data yang diambil dari Lajnah Falakiyah akan diberi keterangan lengkap di halaman
publik & kode sumber, mis:

> Data ijtimak & koordinat kecamatan © Lajnah Falakiyah Ma'had 'Aly Lirboyo, Kediri.
> Digunakan dengan izin tertulis pemegang hak cipta.

Tanpa izin, LIM **TIDAK** akan menyalin atau menampilkan data dari sumber tersebut.

## Surat izin yang diminta
Kepada:
Lajnah Falakiyah Ma'had 'Aly Lirboyo, Kediri, Jawa Timur.

Permohonan izin penggunaan data ijtimak & koordinat kecamatan untuk LIM Digital Platform
(public domain lim.or.id).

## Status
- Permohonan belum dikirim (menunggu keputusan Owner untuk kirim surat ini).
- Hingga izin diterima, `/falak` tetap memakai API Digital Falak milik LIM saja.
- Tidak ada file dari repo Lajnah Falakiyah yang disalin ke repo LIM pada PR ini.

## Referensi
- LICENSE repo Falak-MA-LBY: "Tanpa izin tertulis dari pemegang hak cipta, tidak
  diperkenankan menyalin, mengubah, atau menggabungkan sebagian maupun seluruh isi
  repositori ini ke dalam karya lain."
- PR /falak UI: #164 (beranda) & fitur/ui-publik-falak-hero (ini).
