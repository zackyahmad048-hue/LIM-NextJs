# Analisis Gap: PKO LIM 2025 (MUNAS II) vs repo LIM-NextJs

Basis: PKO LIM MUNAS II (7-8 Februari 2025) dan branch `main` commit `5c17cbc`. Hasil baca kode statis; aplikasi, database, dan RLS **belum dijalankan/diuji**. "hal." = nomor halaman tercetak PKO.

## 1. Ringkasan
- Enam program khusus PKO: lima sudah punya modul; **Kemandirian & Perekonomian belum ada**.
- Pelaporan organisasi (BAB VII) dan laporan keuangan **belum ada**.
- Pengurus Anak Cabang (PAC) disebut di PKO, **tidak ada role-nya**.
- Persuratan, Falak, CMS tidak diatur dalam PKO. Acuannya `docs/backend/06.RBAC.md`; jangan dihapus.

## 2. Pemblokir (P0), kerjakan sebelum UI
| # | Temuan di kode | Akibat |
|---|---|---|
| P0-1 | Tidak ditemukan kode yang membuat `OrganizationalAccount`; `createUserAccount` hanya mengisi role & tipe akun. Seed hanya membuat unit PP | Akun PW/PC buatan aplikasi tidak punya unit, scope wilayah tidak bisa bekerja |
| P0-2 | Tidak ditemukan kode yang membuat `Penugasan` atau `GuruBantuProfile` | Alur Wajib Khidmah putus setelah permohonan disetujui |
| P0-3 | Persetujuan permohonan membuat `Lembaga` tanpa akun `LEMBAGA_EKSTERNAL` (06.RBAC §3.10 mewajibkan) | Lembaga tidak bisa login dan melapor |
| P0-4 | Dari 28 halaman modul dashboard, hanya daftar surat dan Pengguna yang mengecek role di file halaman; `proxy.ts` hanya memetakan role untuk `/admin` | Halaman bisa dibuka lewat URL oleh role lain (sebagian query/service mungkin masih menolak; perlu diuji) |
| P0-5 | Aksi Safari/Pesantren untuk PW/PC tercatat tanpa cek wilayah (`docs/backend/10.ROLE_MAPPING.md` §3) | Risiko tulis lintas wilayah; verifikasi ulang terhadap RLS |
| P0-6 | `nav-config.ts`: Falak menjadi anak menu CMS; grup "Database" menduplikasi tautan | Role non-CMS melihat menu "CMS" yang mengarah ke artikel |

## 3. Ketidaksesuaian aturan PKO dengan skema/kode
| PKO | Repo |
|---|---|
| Laporan WK 2 kali sebulan: keaktifan & kesejahteraan (hal. 61) | `LaporanMingguan` per minggu |
| Permohonan memuat keterangan salaf/modern (hal. 58) | Tidak ada field-nya |
| Pendaftaran Dzulqa'dah-Jumadil Awal; pelaksanaan WK 25 Syawal-4 Sya'ban (hal. 23, 58) | Validasi jadwal Hijriah tidak ditemukan |
| Safari: H-2 Ramadan s.d. 23 Ramadan (hal. 29); Pesantren: 4-23 Ramadan (hal. 34) | Validasi tidak ditemukan |
| Empat format kelas dengan kapasitas (hal. 34-37) | Tidak ada field format |
| Daerah binaan diprioritaskan dari bekas lokasi Safari (hal. 48) | Tidak ada relasi `DaerahBinaan` ke `TitikSafari` |
| Metrik interaksi dan feedback dakwah (hal. 70) | Field ada; pemakaian di UI tidak ditemukan |
| Kurikulum per sekolah (hal. 65) | `PilihanMateriSekolah` ada; pemakaian tidak ditemukan |
| Peserta WK tidak boleh jadi pengelola keuangan (hal. 26) | Belum ada pernyataan/pencatatan |

## 4. Keputusan yang harus Anda ambil (agent dilarang menebak)
| # | Pertanyaan | Saran |
|---|---|---|
| K1 | PAC dijadikan role & unit baru? | Ya, `PAC` di bawah PC, lewat ADR |
| K2 | Laporan WK diubah ke 2 minggu-an? | Ya, ikuti PKO; data mingguan lama dipertahankan |
| K3 | Seleksi guru bantu melibatkan dosen Ma'had Aly; role DOSEN sudah dihapus. Siapa yang mengisi? | Tim WK mencatat hasil seleksi |
| K4 | Program Umum no. 8 menyebut "kegiatan Safari" tiap 6 bulan. Hanya Safari atau semua kegiatan? | Tanyakan ke Pengurus Pusat |
| K5 | PKO: pendaftaran s.d. Jumadil Awal, tetapi seleksi lembaga Rabi'ul Awal (hal. 58-59). Mana yang berlaku? | Tanyakan; jadwal dibuat bisa dikonfigurasi |
| K6 | "PSR Pusat" = `ADMIN_BIDANG_SAFARI`? | Ya |
| K7 | Keuangan: laporan kas sederhana atau pembukuan penuh? | Kas sederhana |
| K8 | Siapa Koordinator Pesantren (role apa)? | Penugasan, bukan role baru |
| K9 | Hak akses fitur baru di tabel §5 setuju? | Itu usulan saya, bukan isi PKO |

## 5. Fitur per modul dan role
Status: **Ada** = halaman/aksi tersedia (belum diuji jalan), **Sebagian**, **Belum ada**.
Kode role: O=OWNER, SK=ADMIN_SEKRETARIAT, TW=TIM_WAJIB_KHIDMAH, CM=CONTENT_MANAGER, AS=ADMIN_BIDANG_SAFARI, AP=ADMIN_BIDANG_PESANTREN_RAMADAN, PW=PW, PC=PC, PS=PANITIA_SAFARI_DAERAH, DS=DELEGASI_SAFARI_DAERAH, PP=PENGAJAR_PESANTREN_RAMADAN, GB=GURU_BANTU, LE=LEMBAGA_EKSTERNAL, PI=PONDOK_INTERNAL

Acuan `06.RBAC` = dokumen repo, bukan PKO. Kolom role adalah usulan untuk fitur yang belum ada.

### Wajib Khidmah (grup menu: Program)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Review permohonan guru bantu | Ada | O SK TW | PKO hal. 58 |
| Data salaf/modern pada permohonan | Belum ada | O SK TW | PKO hal. 58 |
| Akun lembaga otomatis setelah disetujui | Belum ada | O SK TW | 06.RBAC §3.10 |
| Seleksi lembaga & guru bantu, finalisasi penempatan | Belum ada | O TW | PKO hal. 59-60 |
| Buat & kelola penugasan | Belum ada | O TW | PKO hal. 60 |
| Mandat pengawas ke PW/PC | Belum ada | O TW | PKO hal. 60 |
| Lihat penugasan | Ada | O TW PW PC GB LE | PKO hal. 25-26 |
| Laporan perkembangan 2x sebulan | Sebagian | O TW GB LE | PKO hal. 61 |
| Monitoring & cross-check wilayah | Ada | O TW PW PC | PKO hal. 25 |
| Laporan monitoring PW/PC ke Pusat | Belum ada | O TW PW PC | PKO hal. 26 |
| Kasus & mediasi | Sebagian | O TW PW PC | PKO hal. 25 |
| Lembaga melaporkan kendala ke Tim | Belum ada | O TW LE | PKO hal. 26 |
| Teguran keaktifan peserta | Belum ada | O TW | PKO hal. 62 |
| Rapat evaluasi tengah tahun & kelulusan | Belum ada | O TW | PKO hal. 61 |

### Safari Ramadan (grup menu: Program)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Titik safari | Ada | O AS PW PC | PKO hal. 62 |
| Delegasi per titik | Ada | O AS PW PC | PKO hal. 27 |
| Jurnal harian delegasi | Sebagian | O AS DS | PKO hal. 29-31, 64 |
| Persetujuan jurnal berjenjang | Sebagian | O AS PW PC PS | 06.RBAC §3.3 |
| Laporan harian panitia ke Pusat | Belum ada | O AS PS | PKO hal. 63 |
| Sidak per titik | Ada | O AS PW PC | PKO hal. 63 |
| Persiapan: rapat, dana, kesiapan | Belum ada | O AS PS PW PC | PKO hal. 62-63 |
| Dokumentasi & seminar | Belum ada | O AS PS | PKO hal. 63-64 |
| Arsip administrasi & LPJ | Belum ada | O AS PS | PKO hal. 64 |

### Pesantren Ramadan (grup menu: Program)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Sekolah mitra | Ada | O AP PW PC | PKO hal. 65 |
| Rekrutmen pengajar | Belum ada | O AP | PKO hal. 65 |
| Kurikulum & bank materi | Sebagian | O AP | PKO hal. 65 |
| Penugasan pengajar & format kelas | Sebagian | O AP PW PC | PKO hal. 34-37 |
| Laporan harian pengajar | Ada | O AP PP | PKO hal. 66 |
| Supervisi koordinator | Sebagian | O AP PW PC | PKO hal. 67 |
| Sidak sekolah | Ada | O AP | PKO hal. 66-67 |
| Dokumentasi kegiatan | Belum ada | O AP PP | PKO hal. 67 |
| Umpan balik sekolah & peserta | Sebagian | O AP PW PC | PKO hal. 67-68 |
| Evaluasi & indikator kinerja | Belum ada | O AP | PKO hal. 39-42, 68 |

### Dakwah Digital (grup menu: Program)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Unggah konten | Ada | O CM PW PC | PKO hal. 45-46 |
| Persetujuan & publikasi | Ada | O CM | 06.RBAC §3.6 |
| Kalender & perencanaan konten | Belum ada | O CM PW PC | PKO hal. 68-69 |
| Webinar & pendaftar | Sebagian | O CM | PKO hal. 45 |
| Tanya jawab online | Belum ada | O CM | PKO hal. 46 |
| Metrik peserta, interaksi, feedback | Sebagian | O CM PW PC | PKO hal. 70 |

### Daerah Binaan (grup menu: Program)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Pengajuan & status daerah | Sebagian | O PW PC | PKO hal. 70 |
| Prioritas dari bekas titik Safari | Belum ada | O PW PC | PKO hal. 48 |
| Survei kebutuhan & rencana kegiatan | Belum ada | O PW PC | PKO hal. 71 |
| Laporan bulanan | Ada | O PW PC | PKO hal. 49 |
| Evaluasi sebelum/sesudah & partisipasi | Belum ada | O PW PC | PKO hal. 51, 72 |

### Kemandirian Ekonomi (grup menu: Program)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Unit usaha & produk | Belum ada | O SK PW PC | PKO hal. 54 |
| Rencana & evaluasi per kuartal | Belum ada | O SK PW PC | PKO hal. 53 |

### Laporan Berkala (grup menu: Organisasi)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Laporan 9 komponen ke tingkat atas | Belum ada | O SK PW PC | PKO hal. 21, 73-76 |
| Laporan tahunan ke HIMASAL | Belum ada | O SK PW PC | PKO hal. 19 |
| Rekap & status kepatuhan pelaporan | Belum ada | O SK PW | PKO hal. 14-15 |

### Keuangan (grup menu: Organisasi)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Pemasukan, pengeluaran, penggunaan dana | Belum ada | O SK PW PC | PKO hal. 75 |

### Kepengurusan & Alumni (grup menu: Organisasi)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Periode, unit, jabatan, penugasan | Belum ada | O SK | PKO hal. 13-17 |
| Lihat struktur unit sendiri | Belum ada | O SK PW PC | 06.RBAC §3.9 |
| Pendataan alumni muda | Belum ada | O SK TW | PKO hal. 19-20 |

### Persuratan (grup menu: Administrasi)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Buat & lihat surat | Ada | O SK AS AP | 06.RBAC §3.2 |
| Surat unit PW/PC | Belum ada | O SK PW PC | 06.RBAC §3.2 |
| Review, setujui, kirim | Ada | O SK | 06.RBAC §3.2 |

### Portal & Artikel (grup menu: Konten)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Artikel & kategori | Ada | O CM | 06.RBAC §3.5 |

### Digital Falak (grup menu: Konten)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Jadwal shalat | Sebagian | O SK PW PC GB LE PI | 06.RBAC §3.8 |
| Konfigurasi, override, awal bulan | Sebagian | O | 06.RBAC §3.8 |

### Pengguna & Audit (grup menu: Sistem)
| Fitur | Status | Role | Acuan |
|---|---|---|---|
| Buat akun | Ada | O | 06.RBAC |
| Tautkan akun ke unit/lembaga | Belum ada | O | AGENTS.md |
| Log audit | Sebagian | O SK | AGENTS.md |

## 6. Beranda per role
| Role | Cakupan | Kartu ringkas | Antrean tugas |
|---|---|---|---|
| `OWNER` | Seluruh data | Laporan unit terlambat; Surat menunggu persetujuan; Penugasan WK aktif; Daerah binaan aktif | Setujui surat; Aktifkan daerah binaan; Tindak unit yang belum melapor |
| `ADMIN_SEKRETARIAT` | Seluruh data | Surat menunggu review; Surat terkirim periode ini; Laporan unit masuk; Permohonan baru | Review surat; Rekap laporan berkala; Review permohonan guru bantu |
| `TIM_WAJIB_KHIDMAH` | Seluruh data Wajib Khidmah | Permohonan baru; Peserta aktif; Laporan belum masuk; Kasus terbuka | Review permohonan; Tetapkan penempatan; Mediasi kasus; Kirim teguran |
| `CONTENT_MANAGER` | Seluruh konten | Konten menunggu persetujuan; Webinar terjadwal; Pendaftar; Draf artikel | Setujui konten; Jadwalkan konten; Isi metrik kegiatan |
| `ADMIN_BIDANG_SAFARI` | Seluruh data Safari | Titik terisi; Delegasi aktif; Jurnal belum disetujui; Sidak tercatat | Tempatkan delegasi; Cek laporan harian panitia; Susun LPJ |
| `ADMIN_BIDANG_PESANTREN_RAMADAN` | Seluruh data Pesantren | Sekolah mitra; Pengajar bertugas; Laporan hari ini; Rata-rata kepuasan | Tugaskan pengajar; Susun kurikulum; Jadwalkan sidak |
| `PW` | Wilayah sendiri | Cabang sudah melapor; Peserta WK di wilayah; Titik safari; Daerah binaan | Isi laporan berkala; Monitoring peserta WK; Evaluasi laporan cabang |
| `PC` | Cabang sendiri | Peserta WK di cabang; Titik safari; Daerah binaan; Status laporan berkala | Isi laporan monitoring; Isi laporan daerah binaan; Isi laporan berkala |
| `PANITIA_SAFARI_DAERAH` | Daerah tugas | Delegasi di daerah; Jurnal menunggu; Laporan harian terkirim; Kendala terbuka | Setujui jurnal; Kirim laporan harian; Unggah dokumentasi |
| `DELEGASI_SAFARI_DAERAH` | Data sendiri | Titik tugas; Jurnal terisi; Jurnal disetujui | Isi jurnal hari ini |
| `PENGAJAR_PESANTREN_RAMADAN` | Data sendiri | Sekolah tugas; Materi hari ini; Laporan terisi | Isi laporan harian; Unggah dokumentasi |
| `GURU_BANTU` | Data sendiri | Lembaga tugas; Laporan periode ini; Kehadiran bulan ini | Isi absensi; Kirim laporan perkembangan |
| `LEMBAGA_EKSTERNAL` | Lembaga sendiri | Status permohonan; Guru bantu aktif; Laporan periode ini | Kirim laporan perkembangan; Laporkan kendala |
| `PONDOK_INTERNAL` | Unit sendiri | Waktu shalat berikutnya | Lihat jadwal shalat |