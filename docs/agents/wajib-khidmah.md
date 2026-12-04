# Wajib Khidmah Module Navigation Pointer

## Folder Structure

```
modules/wajib-khidmah/
├── application/           # Use cases & domain logic
│   ├── submit-absensi.ts       # Submit daily attendance
│   ├── submit-laporan.ts       # Submit weekly report
│   └── [...] 
│
├── domain/                # Core domain types & rules
│   ├── absensi.types.ts      # Zod schema + RekapBulanan types
│   ├── absensi.repository.ts # Repository interface
│   ├── cross-check.rules.ts  # Cross-check business rules
│   └── [...]
│
├── infrastructure/        # Prisma implementations
│   ├── prisma-absensi.repository.ts
│   ├── prisma-laporan.repository.ts
│   └── [...]
│
└── presentation/          # API & UI layer
    ├── actions/           # Server Actions
    │   ├── submit-absensi.action.ts
    │   ├── submit-laporan.action.ts
    │   └── [...]
    │
    ├── queries/           # Data fetching queries
    │   ├── fetch-rekap-bulanan.query.ts
    │   ├── list-penugasan.query.ts
    │   └── [...]
    │
    ├── api/
    │   └── openapi.ts
    │
    └── dto/
        ├── wajib-khidmah.dto.ts
        └── laporan-riwayat.dto.ts
```

## Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Schema | `*.schema.ts` | `absensi.types.ts` (Zod schema) |
| Repository interface | `*.repository.ts` | `absensi.repository.ts` |
| Prisma impl | `prisma-*.ts` | `prisma-absensi.repository.ts` |
| Server Action | `*.action.ts` | `submit-absensi.action.ts` |
| Query | `*.query.ts` | `fetch-rekap-bulanan.query.ts` |

## Key Database Models

| Model | Fields |
|-------|--------|
| `AbsensiHarian` | `id`, `penugasanId`, `userId`, `tanggal`, `status`, `jumlahJamaah`, `keterangan` |
| `LaporanMingguan` | `id`, `penugasanId`, `pelaporId`, `periodeMinggu`, `periodeTahun`, `jumlahHariHadir` |
| `Penugasan` | `id`, `guruBantuId`, `lembagaId`, `status` |

## Enums (from `prisma/schema.prisma`)

- `StatusAbsensi`: `HADIR`, `IZIN`, `SICK`, `ALFA`, `REMUKAN`
- `StatusPenugasan`: `DIAJUKAN`, `DIAKTIFKAN`, `SELESAI`, `DICABUT`
- `StatusLembaga`: `CALON`, `MITRA_AKTIF`, `NON_AKTIF`
- `Role`: `OWNER`, `ADMIN_SEKRETARIAT`, `PW`, `PC`, `GURU_BANTU`, `LEMBAGA_EKSTERNAL`, ...

## UI Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/dashboard/wajib-khidmah/laporan` | `laporan/page.tsx` | Weekly report form |
| `/dashboard/wajib-khidmah/laporan/absensi/[id]` | `absensi/[id]/page.tsx` | Daily attendance form |
| `/dashboard/wajib-khidmah/laporan/rekap/[id]` | `rekap/[id]/page.tsx` | Monthly recap |