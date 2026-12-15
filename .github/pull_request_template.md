## Ringkasan

<!-- Apa yang berubah, dalam 2-4 kalimat sederhana. -->

## Checklist

- [ ] `bun run lint && bun run typecheck && bun run test` lulus, atau alasan kegagalan dicatat di bawah.
- [ ] Bila ada migrasi baru: SQL lengkapnya sudah ditampilkan dan disetujui Owner — **ingat: push branch menjalankan `migrate deploy` lewat build preview ke database yang sama dengan production**.
- [ ] Bila PR ini stacked (berdasarkan branch PR lain, bukan `main`): urutan merge ditulis di bawah, dan target PR diubah ke `main` setelah PR induk ter-merge.
- [ ] Bila ada RLS/policy baru: `bun run db:verify-rls` dijalankan dengan role runtime (`lim_app`) dan hasilnya dicatat.
- [ ] Bila menyentuh role/izin: cek ADR/RBAC di Server Action, halaman/UI, dan nav-config; ada tes role positif/negatif yang relevan.

## Urutan merge (isi bila stacked)

<!-- Contoh: merge PR ini setelah #NNN, lalu ubah base ke main. -->

## Catatan / risiko

<!-- Keputusan yang belum diambil Owner, risiko tersisa, rollback bila ada. -->
