# Prompt implementasi dashboard LIM (untuk semua AI agent)

## Cara pakai
1. Simpan di repo: `docs/PKO/PKO-LIM-2025.pdf`, `docs/PKO/01-analisis-gap-PKO.md`, dan file ini sebagai `docs/PKO/02-prompt-agent.md`.
2. Pasang skill, lalu jawab K1-K9 (lihat Langkah awal). Yang kosong dianggap belum diputuskan.
3. Untuk tiap sesi agent, tempel **PROMPT INDUK** + **satu** prompt fase.
4. Jalankan berurutan F0 sampai F8. Hanya satu agent yang boleh mengubah `prisma/schema.prisma` pada satu waktu.

## Pasang skill Matt Pocock (sekali saja)
```bash
bunx skills@latest add mattpocock/skills
```
Pilih: `grill-with-docs`, `grilling`, `domain-modeling`, `tdd`, `code-review`, `writing-for-agents`. Perintah versi `bunx` ini belum diuji. Pastikan skill terpasang untuk agent yang dipakai (mis. opencode).

| Kapan | Skill | Siapa yang memanggil |
|---|---|---|
| Sebelum F0 | `grill-with-docs` | Anda (ketik perintahnya) |
| F0-F8 | `tdd` | Agent pembuat |
| Setelah tiap fase | `code-review` | Agent reviewer |
| Saat mengubah AGENTS.md/dokumen agent | `writing-for-agents` | Agent |

## Langkah awal: jawab K1-K9
```text
/grill-with-docs
Topik: keputusan K1-K9 di docs/PKO/01-analisis-gap-PKO.md bagian 4.
Baca PKO dan kode dulu. Tanyakan satu per satu, sertakan saranmu dan halaman PKO-nya.
Jangan putuskan sendiri. Jika jawabannya harus dari Pengurus Pusat, tandai "menunggu".
Tulis jawaban saya ke bagian KEPUTUSAN di docs/PKO/02-prompt-agent.md. Jangan mengubah kode.
Glosarium ke GLOSSARY.md. ADR repo ada di docs/backend/09.ADR.md, sedangkan AGENTS.md
menyebut docs/adr/: tanyakan lokasi yang dipakai sebelum menulis ADR.
```

## KEPUTUSAN (diisi pemilik proyek)
K1: IYA — PAC dijadikan role & unit baru di bawah PC, lewat ADR.
K2: Ya — laporan perkembangan Wajib Khidmah 2x sebulan (PKO hal. 61), data mingguan lama dipertahankan (tidak dihapus).
K3: TIM_WAJIB_KHIDMAH mencatat hasil seleksi guru bantu (role DOSEN sudah tidak ada, ADR-008).
K4: Laporan kegiatan untuk program kerja Safari Ramadan (PKO hal. 29).
K5: Jadwal pendaftaran & seleksi lembaga dikonfigurasi per tahun ajaran (batas pendaftaran + tanggal seleksi disimpan sebagai data, bukan dicocokkan paksa ke satu bulan Hijriah).
K6: Ya, PSR Pusat = ADMIN_BIDANG_SAFARI.
K7: Laporan keuangan tidak dibuat untuk web app, hanya untuk internal.
K8: Untuk Pesantren Ramadan; koordinator melalui penugasan, bukan role baru.
K9: Disetujui — hak akses fitur baru di tabel §5 disetujui.

---

## PROMPT INDUK
```text
Kamu mengerjakan LIM Digital Platform (repo LIM-NextJs).

BACA DULU, berurutan:
1. AGENTS.md (aturan wajib; jika konflik dengan prompt ini, berhenti dan tanya)
2. docs/PKO/01-analisis-gap-PKO.md
3. docs/PKO/PKO-LIM-2025.pdf (bagian yang dirujuk fase ini)
4. docs/PKO/02-prompt-agent.md bagian KEPUTUSAN
5. docs/backend/06.RBAC.md, prisma/schema.prisma, dan modul yang disentuh

ATURAN
- Kerjakan HANYA fase yang diberikan. Dilarang menambah fitur, library, atau refactor di luar fase.
- Dilarang menebak aturan bisnis. Jika butuh keputusan K yang kosong, atau PKO tidak mengaturnya, tulis pertanyaannya dan lewati bagian itu.
- Verifikasi temuan di dokumen analisis terhadap kode terkini sebelum mengubah. Jika sudah tidak berlaku, laporkan.
- Ragu soal API library: cari lewat Context7. Soal Next.js 16 baca juga node_modules/next/dist/docs/.
- Pakai bun/bunx, Prisma 6, TypeScript strict tanpa any, Zod pada setiap input.
- Lapisan DDD: modules/<domain>/{domain,application,infrastructure,presentation}. Prisma hanya di infrastructure.
- Otorisasi dicek di server (halaman, Server Action, route API) memakai modules/authorization. Menyembunyikan menu bukan pengamanan.
- Setiap query dibatasi cakupan pemanggil (unit/lembaga/diri sendiri). Cakupan diambil dari sesi, bukan dari input klien.
- Mutasi akun organisasi mencatat namaPengisi + jabatanPengisi.
- Perubahan skema lewat migrasi; dilarang db push/--force-reset ke produksi. Perubahan arsitektur butuh ADR.
- Jangan edit manual components/ui/* dan generated/*.
- Kerja di branch sendiri (worktree sendiri), tidak push ke main/staging.

CARA KERJA
1. Muat skill tdd. Jika tidak tersedia, berhenti dan laporkan.
2. Tulis rencana singkat: file yang diubah, perubahan skema, hak akses per role, dan titik uji (seam) yang akan dites. Tunggu persetujuan.
3. Satu tes gagal > implementasi secukupnya > lulus, lalu tes berikutnya. Mulai dari aturan domain dan penolakan akses.
4. Jalankan: bun run lint && bun run typecheck && bun run test. Tempel hasil aslinya.

LAPORAN AKHIR
- File yang berubah
- Kriteria selesai: terpenuhi / belum (jujur)
- Yang tidak bisa diverifikasi
- Pertanyaan terbuka
```

---

## F0. Pengamanan akses & menu
```text
FASE F0: Pengamanan akses & menu
Acuan: P0-4, P0-5, P0-6
Keputusan yang dibutuhkan: -
Skill: tdd

KERJAKAN
- Satu fungsi guard per modul dipakai di semua halaman app/dashboard, Server Action, dan app/api/v1.
- Scope wilayah/lembaga/diri pada semua query daftar dan detail, serta aksi tulis Safari & Pesantren.
- Rapikan nav-config.ts: Falak keluar dari CMS, hapus grup Database yang duplikat.
- Catat ACCESS_DENIED ke AuditLog.

KRITERIA SELESAI
- Tes membuktikan tiap dari 14 role ditolak pada modul yang bukan haknya.
- Tes membuktikan PC A tidak bisa membaca/menulis data PC B.
- lint, typecheck, test lulus
```

## F1. Unit, kepengurusan, dan akun
```text
FASE F1: Unit, kepengurusan, dan akun
Acuan: P0-1
Keputusan yang dibutuhkan: K1, K9
Skill: tdd

KERJAKAN
- CRUD periode, unit (PP>PW>PC, PAC bila K1 ya), jabatan, penugasan struktural.
- Form buat akun mewajibkan tautan unit untuk PW/PC/PONDOK_INTERNAL, dalam satu transaksi.
- Skrip audit akun organisasi lama yang belum punya unit (laporkan, jangan tebak unitnya).

KRITERIA SELESAI
- Tidak mungkin membuat akun PW/PC tanpa unit.
- Perubahan role tercatat di audit.
- lint, typecheck, test lulus
```

## F2. Wajib Khidmah ujung ke ujung
```text
FASE F2: Wajib Khidmah ujung ke ujung
Acuan: P0-2, P0-3; PKO hal. 21-27, 58-62
Keputusan yang dibutuhkan: K2, K3, K5
Skill: tdd

KERJAKAN
- Field salaf/modern pada permohonan publik dan review.
- Akun LEMBAGA_EKSTERNAL saat disetujui (kredensial lewat alur reset password, bukan password tetap).
- Profil guru bantu, seleksi, penempatan, pembuatan penugasan, mandat pengawas PW/PC.
- Laporan perkembangan (periode sesuai K2), laporan monitoring PW/PC, lapor kendala, teguran, catatan rapat evaluasi & kelulusan.
- Jadwal pendaftaran dan pelaksanaan bisa dikonfigurasi per tahun ajaran.

KRITERIA SELESAI
- E2E: permohonan > disetujui > penempatan > laporan > cross-check berhasil.
- lint, typecheck, test lulus
```

## F3. Beranda per role
```text
FASE F3: Beranda per role
Acuan: Analisis §6
Keputusan yang dibutuhkan: K9
Skill: tdd

KERJAKAN
- Menu mengikuti grup di analisis §5. Kartu dan antrean tugas per role mengikuti §6, dari data nyata berscope.
- Kartu yang datanya belum ada (fase berikutnya) disembunyikan, jangan diisi angka palsu.
- UI: permukaan solid (tanpa glassmorphism), hierarki tipografi jelas, token dari app/globals.css, target sentuh 44px, responsif mobile, state kosong/muat/gagal.
- Acuan visual: prototipe 'Prototipe Dashboard LIM per Role' (minta screenshot dari pemilik).

KRITERIA SELESAI
- 14 role punya beranda tanpa error; tidak ada tautan ke halaman terlarang.
- lint, typecheck, test lulus
```

## F4. Laporan berkala & keuangan
```text
FASE F4: Laporan berkala & keuangan
Acuan: PKO hal. 19, 21, 73-76
Keputusan yang dibutuhkan: K1, K4, K7, K9
Skill: tdd

KERJAKAN
- Modul laporan 9 komponen, alur kirim ke satu tingkat di atas, status terlambat, rekap HIMASAL tahunan.
- Pencatatan pemasukan/pengeluaran per unit sesuai K7.

KRITERIA SELESAI
- Unit hanya melihat laporannya dan bawahannya.
- lint, typecheck, test lulus
```

## F5. Safari Ramadan
```text
FASE F5: Safari Ramadan
Acuan: PKO hal. 27-32, 62-64
Keputusan yang dibutuhkan: K6
Skill: tdd

KERJAKAN
- Jurnal dengan jenis kegiatan prioritas/penunjang; persetujuan per jurnal berjenjang.
- Laporan harian panitia, persiapan, dokumentasi, seminar, arsip, LPJ.

KRITERIA SELESAI
- Delegasi hanya mengisi jurnalnya sendiri dalam rentang jadwal.
- lint, typecheck, test lulus
```

## F6. Pesantren Ramadan
```text
FASE F6: Pesantren Ramadan
Acuan: PKO hal. 32-42, 65-68
Keputusan yang dibutuhkan: K8
Skill: tdd

KERJAKAN
- Rekrutmen pengajar, kurikulum per sekolah, format kelas + kapasitas, dokumentasi, supervisi, umpan balik sekolah & peserta, evaluasi indikator.

KRITERIA SELESAI
- Materi terkunci saat pelaksanaan (06.RBAC).
- lint, typecheck, test lulus
```

## F7. Dakwah Digital & Daerah Binaan
```text
FASE F7: Dakwah Digital & Daerah Binaan
Acuan: PKO hal. 43-51, 68-72
Keputusan yang dibutuhkan: K1
Skill: tdd

KERJAKAN
- Kalender konten, tanya jawab online, pengisian metrik.
- Relasi daerah binaan ke titik safari, survei kebutuhan, rencana kegiatan, evaluasi sebelum/sesudah.
- Status AKTIF daerah binaan hanya oleh OWNER (06.RBAC).

KRITERIA SELESAI
- Event publik hanya menerima pendaftaran untuk webinar terbit dan kuota tersedia.
- lint, typecheck, test lulus
```

## F8. Kemandirian Ekonomi & alumni
```text
FASE F8: Kemandirian Ekonomi & alumni
Acuan: PKO hal. 19-21, 52-55
Keputusan yang dibutuhkan: K7, K9
Skill: tdd

KERJAKAN
- Unit usaha, produk, jaringan usaha, rencana & evaluasi kuartalan; pendataan alumni muda.

KRITERIA SELESAI
- Akses berscope per unit; data pribadi alumni hanya untuk role yang disetujui K9.
- lint, typecheck, test lulus
```

## Prompt reviewer (agent kedua, setelah tiap fase)
```text
Muat skill code-review. Jika tidak tersedia, berhenti dan laporkan.
Bandingkan branch fase ini terhadap main.
Kamu reviewer. Jangan percaya laporan pembuat; baca diff-nya.
Cek terhadap AGENTS.md, PKO, dan kriteria selesai fase: kebocoran antar unit, aksi tanpa cek role,
aturan bisnis karangan, perubahan di luar fase, tes yang tidak menguji penolakan.
Jalankan lint, typecheck, test. Laporkan temuan dengan file:baris. Jangan mengubah kode.
```