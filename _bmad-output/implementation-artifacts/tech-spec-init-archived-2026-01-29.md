---
title: 'Chat-ZIS Project Initialization'
slug: 'chat-zis-project-init'
created: '2026-01-29'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Shadcn UI', 'Drizzle ORM', 'better-sqlite3', 'Vitest', 'Zod']
files_to_modify: ['package.json', 'tailwind.config.ts', 'src/db/schema.ts', '.env.example', 'src/app/globals.css', 'vitest.config.ts', 'tsconfig.json']
code_patterns: ['kebab-case file naming', 'App Router structure', 'Drizzle schema with UUIDs', 'Dynamic CSS Variables', 'TypeScript Path Aliases (@/*)']
test_patterns: ['Co-located Vitest files', 'Basic utils.test.ts for CI validation']
---

# Tech-Spec: Chat-ZIS Project Initialization

**Created:** 2026-01-29

## Overview

### Problem Statement

Membutuhkan pondasi teknis yang bersih dan sesuai arsitektur untuk memulai pengembangan fitur ZIS (Zakat, Infaq, Shodaqoh) yang aman dan presisi pada proyek baru (Clean Slate).

### Solution

Inisialisasi Next.js 15, Shadcn UI, dan Drizzle ORM dengan struktur folder kebab-case yang terorganisir. Implementasi mencakup skema database awal untuk lembaga (tenants) menggunakan UUID, konfigurasi tema visual "Warm Emerald", dan penyiapan pipa pengujian Vitest.

### Scope

**In Scope:**
- Inisialisasi proyek Next.js 15 dengan TypeScript dan Path Aliases (`@/*`).
- Instalasi dan inisialisasi Shadcn UI.
- Setup Drizzle ORM dengan driver `better-sqlite3` dan UUID sebagai Primary Key.
- Konfigurasi variabel warna Tailwind (`primary: #059669`, `secondary: #F5F5F4`, `accent: #D97706`).
- Pembuatan file skema database `src/db/schema.ts` dengan tabel `tenants`.
- Setup file `.env.example` mencakup toggle `MULTITENANCY_ENABLED` dan petunjuk migrasi.
- Setup **Vitest** dengan file tes contoh `src/lib/utils.test.ts`.
- Konfigurasi `.gitignore` untuk mengabaikan file `*.db` tetapi tetap melacak folder migrasi `.sql`.

**Out of Scope:**
- Implementasi logika hitung zakat (Story 3.1).
- Integrasi API Gemini streaming (Story 2.1).
- Pembuatan komponen UI kustom (Story 3.2).

## Context for Development

### Codebase Patterns

- Penamaan file/folder menggunakan kebab-case.
- Penggunaan Next.js App Router (folder `src/app`).
- Pemisahan logika UI (Shadcn di `src/components/ui`, ZIS di `src/components/zis`).
- Logika bisnis murni diletakkan di `src/lib/zis`.
- Database menggunakan UUID sebagai ID institusi untuk skalabilitas SaaS.
- **Turbopack enabled** (`--turbo` flag) untuk performa pengembangan lokal.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `_bmad-output/planning-artifacts/architecture.md` | Single source of truth untuk keputusan teknis. |
| `_bmad-output/planning-artifacts/ux-design-specification.md` | Panduan warna dan identitas visual. |

### Technical Decisions

- **Drizzle ORM:** Dipilih karena tipe-aman dan mendukung migrasi SQL yang terlacak di Git.
- **Branding Dinamis:** Variabel warna Tailwind dikunci melalui CSS variables agar mendukung multi-tenancy dinamis.
- **Migrasi:** Folder `src/db/migrations` harus di-commit ke repositori demi keamanan sinkronisasi environment.
- **Validasi:** Zod digunakan sebagai skema tunggal untuk validasi input dan database.

## Implementation Plan

### Tasks

- [ ] Task 1: Inisialisasi proyek Next.js 15 dasar
  - File: `package.json`, `tsconfig.json`, `next.config.ts`
  - Action: Jalankan `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --turbo`
- [ ] Task 2: Konfigurasi `.gitignore`
  - File: `.gitignore`
  - Action: Tambahkan `*.db`, `*.db-journal`, dan `.env` ke ignore list. Pastikan `src/db/migrations/*.sql` TIDAK di-ignore.
- [ ] Task 3: Inisialisasi Shadcn UI
  - File: `components.json`, `tailwind.config.ts`
  - Action: Jalankan `npx shadcn-ui@latest init` dan pilih "Neutral" base color.
- [ ] Task 4: Setup Variabel Warna "Warm Emerald"
  - File: `src/app/globals.css`, `tailwind.config.ts`
  - Action: Definisikan CSS variables `--primary`, `--secondary`, `--accent` dengan Hex codes yang disepakati. Update Tailwind config untuk menggunakan variabel tersebut.
- [ ] Task 5: Instalasi Database Dependencies & ORM
  - File: `package.json`
  - Action: Instal `drizzle-orm`, `better-sqlite3`, `zod`, dan `nanoid`. Instal dev deps: `drizzle-kit`, `@types/better-sqlite3`.
- [ ] Task 6: Setup Drizzle Configuration & Schema
  - File: `drizzle.config.ts`, `src/db/schema.ts`, `src/db/index.ts`
  - Action: Buat skema tabel `tenants` dengan UUID primary key. Konfigurasi driver SQLite.
- [ ] Task 7: Setup Vitest Framework
  - File: `vitest.config.ts`, `package.json`
  - Action: Buat file konfigurasi Vitest. Tambahkan skrip `"test": "vitest"` ke package.json.
- [ ] Task 8: Buat Tes Contoh (Validation Test)
  - File: `src/lib/utils.test.ts`
  - Action: Buat tes sederhana untuk fungsi `cn` bawaan Shadcn guna memvalidasi pipa testing.
- [ ] Task 9: Setup Environment Template
  - File: `.env.example`
  - Action: Buat template env dengan `DATABASE_URL`, `MULTITENANCY_ENABLED=false`, dan `GEMINI_API_KEY`.

### Acceptance Criteria

- [ ] AC 1: Given a fresh initialization, when `npm run dev -- --turbo` is called, then the Next.js welcome page loads without errors.
- [ ] AC 2: Given the project root, when checking for `src/db/schema.ts`, then the `tenants` table definition with UUID columns exists.
- [ ] AC 3: Given the Tailwind config, when inspecting `tailwind.config.ts`, then custom color keys (`primary`, `secondary`, `accent`) are mapped to CSS variables.
- [ ] AC 4: Given the testing setup, when running `npm test`, then the `utils.test.ts` passes successfully.
- [ ] AC 5: Given the Multi-tenancy requirement, when `MULTITENANCY_ENABLED` is checked in `.env.example`, then it defaults to `false`.

## Additional Context

### Dependencies

- `next@15.x`
- `drizzle-orm@latest`
- `better-sqlite3@latest`
- `zod@latest`
- `vitest@latest` (dev)

### Testing Strategy

- Pipa pengujian lokal menggunakan Vitest.
- Fokus pada logika bisnis murni di `src/lib/zis`.

### Notes

- Inisialisasi ini krusial untuk memastikan Barry tidak perlu melakukan refaktor struktur folder di tengah jalan.
- Penggunaan Path Aliases `@/*` wajib dipatuhi oleh seluruh pengembang/agen AI.
