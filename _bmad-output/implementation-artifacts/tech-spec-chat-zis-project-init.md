---
title: 'Chat-ZIS Project Initialization'
slug: 'chat-zis-project-init'
created: '2026-01-29'
status: 'ready-for-dev'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Shadcn UI', 'Drizzle ORM', 'better-sqlite3', 'Vitest', 'Zod', 'nanoid']
files_to_modify: ['package.json', 'tailwind.config.ts', 'src/db/schema.ts', '.env.example', 'src/app/globals.css', 'vitest.config.ts', 'tsconfig.json', '.eslintrc.json']
code_patterns: ['kebab-case file naming (enforced)', 'App Router structure', 'Drizzle schema with nanoid', 'Dynamic CSS Variables', 'Singleton DB client pattern']
test_patterns: ['Co-located Vitest files', 'Basic utils.test.ts for CI validation']
---

# Tech-Spec: Chat-ZIS Project Initialization

**Created:** 2026-01-29

## Overview

### Problem Statement

Membutuhkan pondasi teknis yang bersih dan sesuai arsitektur untuk memulai pengembangan fitur ZIS (Zakat, Infaq, Shodaqoh) yang aman dan presisi pada proyek baru yang sudah berisi folder konfigurasi (Avoid directory conflict).

### Solution

Inisialisasi manual Next.js 15 (React 19), Shadcn UI (Slate theme), dan Drizzle ORM. Implementasi mencakup skema database awal menggunakan `nanoid`, konfigurasi tema visual "Warm Emerald" dengan variabel foreground spesifik, dan penyiapan pipa pengujian Vitest UI yang terisolasi.

### Scope

**In Scope:**
- Inisialisasi proyek secara manual (Manual `package.json`) untuk menghindari konflik direktori.
- Instalasi dan inisialisasi Shadcn UI menggunakan base color "Slate".
- Setup Drizzle ORM dengan driver `better-sqlite3` dan `nanoid` sebagai Primary Key.
- Konfigurasi variabel warna Tailwind (`primary: #059669`, `secondary: #F5F5F4`, `accent: #D97706`) dan `foreground`-nya.
- Penegakan aturan penamaan file kebab-case melalui plugin ESLint.
- Pembuatan file skema database `src/db/schema.ts` dengan tabel `tenants` (nanoid PK, timestamps).
- Setup database client dengan **Singleton Pattern** untuk mencegah kebocoran koneksi.
- Setup **Vitest** dengan dashboard visual (@vitest/ui) pada port 5120.

**Out of Scope:**
- Implementasi logika hitung zakat (Story 3.1).
- Integrasi API Gemini streaming (Story 2.1).

## Context for Development

### Codebase Patterns

- **Naming Enforcement:** Semua file/folder wajib kebab-case (diawasi oleh `eslint-plugin-check-file`).
- **DB Client:** Menggunakan pola `globalThis` di `src/db/index.ts`.
- **Primary Keys:** Menggunakan `nanoid(12)` untuk ID publik yang aman dan ringkas.
- **Turbopack enabled** (`--turbo` flag) untuk performa pengembangan lokal.

## Implementation Plan

### Tasks

- [ ] Task 1: Inisialisasi manual `package.json` dan folder `src`
  - File: `package.json`, `.gitignore`
  - Action: Buat `package.json` manual dengan dependencies Next 15, React 19, dll. Setup `.gitignore` untuk `*.db` dan `node_modules`.
- [ ] Task 2: Instalasi Core Dependencies & Linter
  - Action: `npm install next react react-dom lucide-react drizzle-orm better-sqlite3 zod nanoid`. Dev: `npm install -D typescript tailwindcss postcss autoprefixer eslint eslint-config-next eslint-plugin-check-file drizzle-kit vitest @vitest/ui`.
- [ ] Task 3: Konfigurasi ESLint (Kebab-case Enforcement)
  - File: `.eslintrc.json`
  - Action: Tambahkan rule `check-file/filename-naming-convention` untuk memaksa kebab-case pada seluruh folder `src`.
- [ ] Task 4: Inisialisasi Shadcn UI & Tema "Warm Emerald"
  - File: `src/app/globals.css`, `tailwind.config.ts`
  - Action: Jalankan `npx shadcn-ui@latest init`. Update Hex codes: Primary `#059669` (FG: `#FFFFFF`), Secondary `#F5F5F4` (FG: `#1C1917`), Accent `#D97706` (FG: `#FFFFFF`).
- [ ] Task 5: Setup Drizzle Configuration & Schema (Singleton)
  - File: `src/db/schema.ts`, `src/db/index.ts`, `drizzle.config.ts`
  - Action: Buat skema `tenants`. Implementasi client di `index.ts` menggunakan pengecekan `global.db` untuk mode development.
- [ ] Task 6: Setup Vitest Framework & UI (Port 5120)
  - File: `vitest.config.ts`
  - Action: Konfigurasi port `5120` untuk UI. Tambahkan skrip `"test:ui": "vitest --ui --port 5120"`.
- [ ] Task 7: Buat Tes Contoh & Env Template
  - File: `src/lib/utils.test.ts`, `.env.example`
  - Action: Tes fungsi `cn`. Setup template dengan `DATABASE_URL=file:./sqlite.db`.

### Acceptance Criteria

- [ ] AC 1: Given existing config folders, when `npm run dev` is called, then the server starts manually without "directory not empty" errors.
- [ ] AC 2: Given a new file with PascalCase (e.g., `TestFile.ts`), when `npm run lint` is called, then it fails with a kebab-case violation error.
- [ ] AC 3: Given the DB client, when multiple requests are made, then only one connection to `sqlite.db` is maintained (Singleton).
- [ ] AC 4: Given the Tailwind config, when inspecting `globals.css`, then `primary-foreground` is set to white (#FFFFFF).
- [ ] AC 5: Given the Vitest UI command, when running `npm run test:ui`, then it is accessible on `localhost:5120`.

## Additional Context

### Dependencies
- `eslint-plugin-check-file`: Untuk konsistensi penamaan.
- `big.js`: Untuk presisi (akan diinstal di Epic 3, siapkan tempatnya sekarang).

### Notes
- Manual initialization diperlukan karena folder proyek tidak kosong.
- Pastikan `better-sqlite3` terkompilasi dengan benar sesuai OS (win32).