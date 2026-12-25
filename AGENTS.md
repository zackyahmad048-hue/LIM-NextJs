# AGENT GUIDELINES — LIM Digital Platform

Mandatory first source of truth for agents. Read before writing code. If a request conflicts with this file, stop and ask.

## Tech stack (pinned — do not substitute without an ADR)

- Next.js **16** (App Router, Turbopack, `proxy.ts` — **not** `middleware.ts`)
- Runtime/package manager: **Bun** (`bun` / `bunx`, never npm/pnpm/yarn)
- TypeScript **5** (`strict: true`, no `any`)
- ORM: **Prisma 6** (`@prisma/client@6`, `prisma@6`) — Prisma 7/8 break `generate`/`migrate`/`db push`
- Database: PostgreSQL (Neon serverless)
- Auth: Better Auth + Prisma adapter, custom RBAC
- Validation: **Zod on every input** (Server Actions + API routes)
- Styling: Tailwind **v4** (CSS-first, `app/globals.css`, no `tailwind.config.ts`)
- UI: shadcn/ui — **do not hand-edit `components/ui/*`**; extend via wrappers. Pengecualian tunggal (ADR-022): `components/ui/button.tsx` & `components/ui/input.tsx` boleh diedit minimal untuk target sentuh mobile 44px, `text-base`, `rounded-xl` (lihat `docs/frontend/UI-MOBILE-STANDAR.md` §6)
- Tests: Vitest + Playwright

## Commands

```bash
bun install                 # install (bun.lock)
bun run dev                 # dev server (Turbopack)
bun run lint                # ESLint
bun run typecheck           # tsc --noEmit
bun run format              # Prettier
bun run build               # prisma generate && prisma migrate deploy && next build
bun run start               # production server
```

Database:
```bash
bunx prisma@6 generate      # -> generated/client (never edit by hand)
bunx prisma@6 validate
bunx prisma@6 db push       # dev only, never --force-reset on prod
bunx prisma@6 migrate dev --name <name>
bunx prisma@6 migrate deploy
bun run db:seed             # bunx tsx prisma/seed.ts (idempotent)
bun run db:verify-rls
```

Tests:
```bash
bun run test                # vitest run (colocated *.test.ts)
bun run test:e2e            # playwright
```

**Before declaring done:** `bun run lint && bun run typecheck && bun run test && bunx next build`

## Architecture (modular monolith, DDD)

Each domain: `modules/<domain>/{domain,application,infrastructure,presentation}`.

Real modules: `audit`, `authentication`, `authorization`, `cms`, `daerah-binaan`, `dakwah-digital`, `falak`, `letter`, `pesantren-ramadan`, `safari`, `shared`, `wajib-khidmah`.

Boundary rules:
- `domain/` must not import `@/generated/client`, `next/*`, or any framework.
- `infrastructure/` is the **only** layer importing `@/generated/client` (never `@prisma/client`).
- `presentation/` talks to `application/` only — never Prisma directly.
- Cross-domain access goes through the other domain's `application/` public API.

Import alias: `@/*` → project root (`tsconfig` + `vitest`). No deep relative chains.

Next.js 16: route protection lives in root `proxy.ts`, not `middleware.ts`. `params`/`searchParams`/`cookies()`/`headers()` are Promises — `await` them.

## Database rules (schema is ground truth)

- Primary key: `id String @id @default(cuid())`. Every model: `createdAt`, `updatedAt`.
- Business entities (Letter, User, Penugasan, Article, …) soft-delete via `deletedAt`; child/lookup/join tables hard-delete cascade.
- Enums: **one value per line** (inline `{ A, B, C }` is a parse error). Every relation bidirectional.
- Index every FK, filter, sort, slug, email, letter-number field.
- Avoid N+1: `include`/`select`, never query inside a loop.
- Letter numbering: only on transition to `SENT`, reset per `PeriodeKhidmat`, counters in a `Serializable` transaction.
- Prisma Client output: `generated/client`. Import only from `@/generated/client`.
- Production schema changes via `migrate deploy`; never `db push`/`--force-reset` on production.
- **Preview deploys share the production database** (Vercel preview `DATABASE_URL` = production, Owner decision; cannot be verified from repo; Owner will verify in Vercel). Neon branch per-PR is a proposed target only, not current fact. Pushing any branch triggers a preview build whose `migrate deploy` applies pending migrations to production. Show new migration SQL to the Owner and get approval **before pushing**; keep migrations additive-only until merged.
- **`bun run build` executes `prisma generate && prisma migrate deploy && next build`**, running `migrate deploy` against the active `DATABASE_URL`. **DILARANG menjalankan `bun run build` untuk verifikasi lokal** (menjalankan migrasi ke database yang aktif). Verifikasi lokal pakai `bunx next build` (hanya jika `DATABASE_URL` menunjuk database lokal/terisolasi). Pemisahan `migrate deploy` dari `next build` hanya sebagai usulan ADR; tidak mengubah `package.json`/`vercel.json`.
- **Partial unique index on `DelegasiSafari.userId` WHERE `deletedAt` IS NULL** exists in production DB (created via raw SQL in PR #80 migration `20261216180000_adr019_drop_approval_unique_delegasi`). Prisma schema does **not** declare this index (`@@unique([userId])` partial not supported). **Do not** accept `DROP INDEX` proposals from `prisma migrate dev` for this index; it only exists in DB, not in Prisma schema. CI uses `prisma migrate deploy` (not `migrate diff`), so this is not an issue currently.

## Auth & authorization

- Roles (`Role` enum): `OWNER`, `ADMIN_SEKRETARIAT`, `TIM_WAJIB_KHIDMAH`, `CONTENT_MANAGER`, `ADMIN_BIDANG_SAFARI`, `ADMIN_BIDANG_PESANTREN_RAMADAN`, `PW`, `PC`, `PAC`, `PANITIA_SAFARI_DAERAH`, `DELEGASI_SAFARI_DAERAH`, `PENGAJAR_PESANTREN_RAMADAN`, `GURU_BANTU`, `LEMBAGA_EKSTERNAL`, `PONDOK_INTERNAL`.
- **Role count**: 15 (enum Prisma). `docs/backend/10.ROLE_MAPPING.md` mencatat 14 role (mengabaikan `PAC`); `PAC` dicatat "perlu keputusan Owner" (Owner: pertahankan 15 role). Konflik tertulis di `docs/backend/10.ROLE_MAPPING.md`; tidak mengubah enum/Schema tanpa keputusan Owner.
- `AccountType`: `PERSONAL` | `ORGANIZATIONAL`. Organizational mutations must record `namaPengisi` + `jabatanPengisi`.
- Effective permission = `role` + the actor's unit from `OrganizationalAccount` (the unit source actually in use). `PenugasanStruktural`/`PeriodeKhidmat` exist in schema but are **not** an active authorization source in practice (Owner decision 2026-12-15, ADR-018 PR-4 addendum) — do not build authorization on them without Owner confirmation.
- Row-Level Security is mandatory: scope every query by the caller's organization (PC Surabaya ≠ PC Malang).
- Semua baca/tulis dashboard yang menyentuh data ber-RLS wajib berjalan di dalam satu `withModuleGuard`/`runWithSessionTenant` (termasuk beberapa query paralel dalam `Promise.all`) — di luarnya RLS mengembalikan nol baris tanpa error.
- `proxy.ts` protects routes; **Server Actions re-check authorization independently**. UI hiding is not security.
- MFA required for `OWNER`, `ADMIN_SEKRETARIAT`, `ADMIN_BIDANG_*`.
- Full matrix: `docs/backend/06.RBAC.md`.

## Security

- Zod validation on every Server Action and API route. No exceptions.
- No `$queryRawUnsafe`; no string interpolation into SQL.
- Secrets never prefixed `NEXT_PUBLIC_`; never logged or committed.
- Audit log: login/logout, letter → `SENT`, penugasan → `DICABUT`/`SELESAI`, deletes, role changes, `ACCESS_DENIED`.

## Testing

- Vitest: colocate `*.test.ts` beside source, AAA pattern, independent tests, never against production data.
- Playwright E2E in `e2e/`.
- Coverage targets: `domain/` 90%+ · `application/` 80%+ · `infrastructure/` 70%+ · `presentation/` 60%+.

## Hard bans

- `pages/` directory · `middleware.ts` · Prisma in `domain/`/`presentation/` · cross-domain `infrastructure/` imports
- `any` · manual `useMemo`/`useCallback`/`memo` · un-awaited `params`/`searchParams`/`cookies()`/`headers()` · silent `catch {}` · leftover `console.log`
- npm/pnpm/yarn · Prisma 7/8 · `tailwind.config.ts` · `unstable_cache` (use Cache Components)
- Import from `@prisma/client` · inline enums · one-way relations · implicit many-to-many · hardcoded `DATABASE_URL`/roles/`levelCode` · letter number before `SENT` · `db push`/`--force-reset` on production
- Zod bypass · UI-only authorization · cross-organization data access · secrets in client bundle/logs/Git · sensitive files in `/public`
- Direct push to `main`/`staging` · merging with failing CI · architectural change without an ADR · inventing business rules
- Dilarang mengubah `components/motion/motion-tokens.ts` atau nilai durasi/ease/stagger menu publik tanpa persetujuan eksplisit Owner.

## Documentation map

Read before implementing:
- `docs/backend/01.TECH_STACK.md` — stack, DDD layering, roles, golden flow
- `docs/backend/02. PRISMA_SCHEMA.md` — schema naming, indexing, soft delete, relations, migrations
- `docs/backend/03.API_CONVENTIONS.md` — Server Action/REST contracts, pagination, revalidation
- `docs/backend/04.SECURITY.md` — auth, RBAC, validation, uploads, audit
- `docs/backend/05.TESTING.md` — priorities, patterns, coverage, CI
- `docs/backend/06.RBAC.md` — per-role permission matrix
- `docs/backend/07.DEPLOYMENT.md` — CI/CD, rollback, backup
- `docs/backend/08.DEVELOPMENT.md` — git workflow, review, standards
- `docs/backend/09.ADR.md` — architecture decisions (ADR di `docs/backend/NNN.ADR-NNN.md`)
- Before creating `ADR-NNN`: check open PRs and remote branches for the same number (`gh pr list`, `git ls-remote --heads origin`) — parallel sessions have collided on the same ADR number before.
- `prisma/schema.prisma` — ground truth for models, fields, enums

Escalation rule: if docs and code disagree, report the conflict — do not silently pick one.

**Kredensial seed** (`owner@lim.or.id`, `admin@lim.or.id`, dsb.) **tidak ditulis di sini**. Kredensial seed tersebar di: `prisma/seed.ts:1`, `docs/backend/AUTH_SETUP.md:1`, `e2e/wajib-khidmah.spec.ts:1`, `e2e/safari.spec.ts:1`, `e2e/rekap.spec.ts:1`, `e2e/safari.spec.ts:2`, `e2e/safari.spec.ts:3`, `e2e/safari.spec.ts:4` (berkas:baris, tanpa nilai). `env.example` berisi kredensial LightRAG, bukan LIM. **Tidak ada env.example untuk LIM NextJS**. Rotasi kredensial oleh Owner diperlukan karena riwayat git; tidak ada env.example LIM untuk rujukan nilai. Rujuk `env.example` hanya untuk nama variabel (tanpa nilai).

## Agent skills

### Subagent discipline

Subagent yang menulis kode wajib memakai worktree sendiri dan tidak boleh mengganti branch di checkout bersama. Perbaikan satu/dua baris dan merge mekanis dikerjakan sesi induk; subagent dipakai untuk slice vertikal.

### Issue tracker

GitHub issues at `https://github.com/zackyahmad048-hue/LIM-NextJs`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` and `docs/backend/NNN.ADR-NNN.md`. See `docs/agents/domain.md`.

### Wajib Khidmah module

Folder map, naming conventions, key models/enums, and UI routes. See `docs/agents/wajib-khidmah.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, code comments, or a pixel clone from a reference, read these installed skill files directly (these paths win over a same-named global skill):
- Core filter, UI, copy, or code comments: `antislop`: `.opencode/skills/antislop/SKILL.md` · UI / visual: `antislop-ui`: `.opencode/skills/antislop-ui/SKILL.md` · Copy & text: `antislop-copywriting`: `.opencode/skills/antislop-copywriting/SKILL.md`
- People: `antislop-human`: `.opencode/skills/antislop-human/SKILL.md` · Mobile / responsive: `antislop-layoutmobile`: `.opencode/skills/antislop-layoutmobile/SKILL.md` · Code comments: `antislop-code`: `.opencode/skills/antislop-code/SKILL.md`
Apply the core's rules while working, following the saved global mode preference — do not announce the mode and do not ask a mode question.
For a task with no UI, copy, interface, or comment surface, do not load or apply antislop. To update: `npx antislop-ai --update`.
<!-- antislop:end -->
