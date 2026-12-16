# E2E (Playwright) — runbook singkat

Tes E2E ada di `e2e/`. `bun run test:e2e` menjalankan Playwright dengan `playwright.config.ts` (default `http://localhost:3000`).

## Mode biasa (CI / lokal, tanpa fixture DB khusus)
- `e2e/ui.spec.ts` dipakai CI (smoke). Skenario yang butuh akun/fixture (mis. `e2e/panitia.spec.ts`) akan **skip** otomatis bila env fixture tidak disetel.

## Mode fixture (butuh data akun + DB sementara)
Gunakan ini untuk skenario yang butuh role/akun tertentu. **Jangan pakai database production.**

1. Buat **branch Neon sementara** dari project yang dipakai dev, ambil connection string pooled role `lim_app`.
2. Jalankan dev server terhadap branch itu (port bebas, mis. 3100):
   - `DATABASE_URL="<url-branch>" DIRECT_URL="<url-branch>" bun run dev --port 3100`
3. Siapkan akun/fixture di branch sementara (buat user via endpoint auth, lalu set `OrganizationalAccount`/data lewat SQL di branch itu). Catat kredensialnya.
4. Jalankan tes dengan env fixture dan `E2E_BASE_URL` (ini melewati `webServer` bawaan config):
   - `E2E_BASE_URL=http://localhost:3100 E2E_OWNER_EMAIL=... E2E_OWNER_PASSWORD=... E2E_PC_EMAIL=... E2E_PC_PASSWORD=... E2E_PC_OTHER_EMAIL=... E2E_PC_OTHER_PASSWORD=... bunx playwright test e2e/<spec>.ts --reporter=list`
   - Seluruh spec Safari (termasuk yang hanya login, karena login menulis sesi) butuh `DATABASE_URL` branch uji **dan** `E2E_ALLOW_DB_WRITE=1`. Tanpa flag itu spec di-skip; koneksi yang sama dengan `.env` lokal otomatis ditolak (produksi tidak boleh jadi target tulis tes). Job CI `e2e-smoke` tidak punya DB → semua spec Safari di-skip.
5. Bersihkan: hentikan dev server, hapus data fixture yang dibuat saat tes, lalu **hapus branch Neon sementara**.

Catatan:
- Jangan jalankan `db:seed`/migrasi ke production. Migrasi hanya bila memang diuji dan dengan persetujuan Owner (preview deploy = production).
- `playwright.config.ts` membaca `E2E_BASE_URL`; bila disetel, `webServer` tidak dijalankan.
