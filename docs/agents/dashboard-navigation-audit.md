# Dashboard Navigation Audit by Role

**Tanggal Audit**: 2026-12-23  
**Berkas sumber**: `components/layout/nav-config.ts`, `modules/authentication/domain/permissions.ts`

## Ringkasan

Dashboard memiliki 4 grup menu utama:
1. **Utama** - Ringkasan (semua role)
2. **Administrasi** - Persuratan (6 role)
3. **Program** - Wajib Khidmah, Safari Ramadan, Pesantren Ramadan, Dakwah Digital, Daerah Binaan
4. **Konten** - CMS, Falak
5. **Pengaturan** - Pengguna, Matrix Hak Akses, Unit Organisasi, Periode Khidmat
6. **Kepengurusan** - Unit Organisasi, Periode Khidmat (khusus AC)

## Tabel Akses Menu per Role

| Role | Utama | Persuratan | Wajib Khidmah | Safari Ramadan | Pesantren | Dakwah | Daerah Binaan | CMS | Falak | Pengguna | Matrix | Unit | Periode |
|------|-------|------------|---------------|------------------|-----------|--------|---------------|-----|-------|----------|--------|------|---------|
| **OWNER** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **ADMIN_SEKRETARIAT** | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ | ✅ |
| **TIM_WAJIB_KHIDMAH** | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✗ | ✗ | ✗ | ✗ |
| **CONTENT_MANAGER** | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ✗ | ✗ |
| **ADMIN_BIDANG_SAFARI** | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✗ | ✗ |
| **ADMIN_BIDANG_PESANTREN_RAMADAN** | ✅ | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✗ | ✗ |
| **PW** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ✅ |
| **PC** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ✅ |
| **PAC** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| **PANITIA_SAFARI_DAERAH** | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✗ | ✗ |
| **DELEGASI_SAFARI_DAERAH** | ✅ | ❌ | ❌ | ✅* | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✗ | ✗ |
| **PENGAJAR_PESANTREN_RAMADAN** | ✅ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✗ | ✗ |
| **GURU_BANTU** | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✗ | ✗ |
| **LEMBAGA_EKSTERNAL** | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✗ | ✗ |
| **PONDAK_INTERNAL** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✗ | ✗ |

*DELEGASI_SAFARI_DAERAH - Ringkasan Safari tidak ditampilkan, "Data saya" muncul di atas

## Detail Menu Safari Ramadan per Role

| Item | OWNER | ADMIN_SEKRETARIAT | ADMIN_BIDANG_SAFARI | PW | PC | PANITIA_SAFARI_DAERAH | DELEGASI_SAFARI_DAERAH |
|------|:-----:|:-----------------:|:-------------------:|:--:|:--:|:---------------------:|:----------------------:|
| Ringkasan | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Jurnal | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Laporan | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Delegasi & Panitia | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Data saya | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ |

## Kesimpulan

### Role dengan Akses Penuh (OWNER)
Semua menu dan modul tersedia.

### Role Admin Utama
- **ADMIN_SEKRETARIAT**: Persuratan, Falak, Unit, Periode
- **ADMIN_BIDANG_SAFARI**: Persuratan, Safari
- **ADMIN_BIDANG_PESANTREN_RAMADAN**: Safari, Pesantren

### Role Organisasional (PW, PC)
Akses penuh ke semua modul utama kecuali Pengguna/Matrix.

### Role Khusus
- **PAC**: Hanya Unit dan Periode di "Kepengurusan"
- **DELEGASI_SAFARI_DAERAH**: Hanya "Data saya" di Safari
- **TIM_WAJIB_KHIDMAH**: Wajib Khidmah
- **CONTENT_MANAGER**: Dakwah Digital, CMS
- **GURU_BANTU**: Wajib Khidmah, Falak
- **PENGAJAR_PESANTREN_RAMADAN**: Wajib Khidmah, Pesantren
- **LEMBAGA_EKSTERNAL**: Wajib Khidmah, Falak
- **PANITIA_SAFARI_DAERAH**: Safari Ringkasan
- **PONDAK_INTERNAL**: Falak

## Pertemuan dengan Role Mapping Docs

Ada konflik:
- `AGENTS.md` baris 82: 15 roles dicantumkan termasuk `PAC`
- `docs/backend/10.ROLE_MAPPING.md`: 14 roles (tanpa PAC)

**Owner telah memutuskan**: Pertahankan 15 roles termasuk PAC. Konflik sudah dokumentasi di `docs/backend/10.ROLE_MAPPING.md`.