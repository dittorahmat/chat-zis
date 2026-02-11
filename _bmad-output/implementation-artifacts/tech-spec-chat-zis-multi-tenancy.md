---
title: 'Chat-ZIS Multi-tenancy & Institution Routing'
slug: 'chat-zis-multi-tenancy'
created: '2026-01-29'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'TypeScript', 'Drizzle ORM', 'better-sqlite3', 'React Context']
files_to_modify: ['src/middleware.ts', 'src/app/[tenantSlug]/layout.tsx', 'src/app/[tenantSlug]/page.tsx', 'src/hooks/use-tenant.ts', 'src/components/providers/tenant-provider.tsx', '.env.example', 'src/lib/tenants.ts', 'src/app/globals.css', 'src/db/schema.ts']
code_patterns: ['Dynamic Routes ([slug])', 'Next.js Middleware with Exclusions', 'React Context Provider', 'unstable_cache for DB config', 'CSS color-mix for contrast']
test_patterns: ['Tenant resolution integration tests', 'Middleware slug normalization tests']
---

# Tech-Spec: Chat-ZIS Multi-tenancy & Institution Routing

**Created:** 2026-01-29

## Overview

### Problem Statement

Sistem harus bisa melayani banyak lembaga ZIS melalui URL slug dinamis (SaaS mode) atau mengacu pada konfigurasi tunggal (Standalone mode) secara transparan dan aman.

### Solution

Implementasi Middleware Next.js untuk ekstraksi slug dan deteksi mode view (widget vs standalone). Data lembaga akan di-cache untuk performa dan disebarkan ke seluruh aplikasi melalui `TenantProvider` (React Context) untuk branding dinamis (warna/logo) dan personalisasi sapaan.

### Scope

**In Scope:**
- Setup Dynamic Routing `src/app/[tenantSlug]` dengan Route Groups.
- Implementasi Middleware dengan pengecualian folder statis (`_next`, `api`, `favicon`, dll).
- Penanganan mode `?view=widget` untuk layout minimalis (custom scrollbar).
- Pembuatan `TenantProvider` untuk distribusi data lembaga (nama, logo, warna, custom greeting).
- Integrasi `unstable_cache` dengan fallback ke `DEFAULT_INSTITUTION_SLUG` jika DB gagal.
- Implementasi Metadata API untuk dynamic title dan favicon per lembaga.
- Redirect otomatis dari slug tidak valid ke `/explore` (SaaS mode).

**Out of Scope:**
- Pembuatan dashboard admin untuk pendaftaran lembaga (Phase 2).

## Context for Development

### Codebase Patterns

- **Dynamic Identity:** Menggunakan CSS `color-mix` untuk memastikan kontras teks otomatis pada warna primer.
- **Middleware Guard:** Middleware memvalidasi eksistensi slug di database dan meng-handle normalisasi lowercase.
- **Resilience:** Fallback ke konfigurasi default dari `.env` jika koneksi database SQLite terinterupsi.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/db/schema.ts` | Referensi kolom tabel `tenants`. |
| `src/db/index.ts` | Client DB (Singleton) untuk pengambilan data config. |
| `_bmad-output/planning-artifacts/architecture.md` | Keputusan arsitektur SaaS vs Standalone. |

### Technical Decisions

- **Routing:** Seluruh fitur chat dibungkus dalam dynamic segment `[tenantSlug]`.
- **Contrast Logic:** Menggunakan CSS modern untuk kalkulasi warna foreground guna menjaga standar WCAG 2.1 AA tanpa JS library tambahan.
- **Exclusion List:** Middleware mengabaikan path: `/api`, `/_next`, `/static`, `/favicon.ico`.

## Implementation Plan

### Tasks

- [ ] Task 1: Update Environment Template & Schema
  - File: `.env.example`, `src/db/schema.ts`
  - Action: Tambahkan `DEFAULT_INSTITUTION_SLUG="baznas"`. Tambahkan kolom `custom_greeting` (text) ke tabel `tenants`.
- [ ] Task 2: Implementasi Middleware Routing & Exclusions
  - File: `src/middleware.ts`
  - Action: Ekstrak slug, normalisasi lowercase. Implementasi matcher exclusion untuk folder statis. Suntikkan `x-tenant-slug` dan `x-view-mode` ke request headers.
- [ ] Task 3: Data Fetching Logic (src/lib/tenants.ts)
  - File: `src/lib/tenants.ts`
  - Action: Implementasi `getTenantBySlug` menggunakan `unstable_cache`. Tambahkan logika pencarian database dan fallback ke default slug jika record tidak ditemukan atau DB error.
- [ ] Task 4: Setup Dynamic Layout & Branding
  - File: `src/app/[tenantSlug]/layout.tsx`, `src/app/globals.css`
  - Action: Ambil data lembaga di server component. Inject CSS variables langsung ke tag `body`. Gunakan CSS `color-mix` untuk dinamisasi foreground warna primer.
- [ ] Task 5: Implementasi Metadata API & Favicon
  - File: `src/app/[tenantSlug]/layout.tsx`
  - Action: Generate metadata dinamis: Title "Chat Konsultasi - [Nama Lembaga]" dan Ikon (Favicon) merujuk ke `logoUrl`.
- [ ] Task 6: TenantProvider & Custom Greeting
  - File: `src/components/providers/tenant-provider.tsx`, `src/hooks/use-tenant.ts`
  - Action: Buat context untuk menyimpan data lembaga. Masukkan field `customGreeting` dari database ke dalam state provider.
- [ ] Task 7: View Mode & Scrollbar Logic
  - File: `src/app/[tenantSlug]/layout.tsx`, `src/app/globals.css`
  - Action: Jika `view=widget`, sembunyikan navigasi. Terapkan utility class untuk scrollbar estetik.
- [ ] Task 8: Root & Invalid Slug Redirect
  - File: `src/app/page.tsx`, `src/middleware.ts`
  - Action: Redirect `/` ke `/baznas` (atau explore). Arahkan slug ilegal ke halaman `/404` kustom atau `/explore`.

### Acceptance Criteria

- [ ] AC 1: Given `MULTITENANCY_ENABLED=true`, when accessing `/DOMPET-DHUAFA`, then the browser redirects to `/dompet-dhuafa` with the correct branding.
- [ ] AC 2: Given a request with `?view=widget`, when the page loads, then the UI is stripped of headers and displays a specialized thin scrollbar.
- [ ] AC 3: Given the Metadata API, when inspecting the browser tab, then it displays the institution's name and specific logo as favicon.
- [ ] AC 4: Given a valid slug, when the component calls `useTenant()`, then it returns the `customGreeting` defined in the database.
- [ ] AC 5: Given a non-existent slug, when accessed, then the system redirects the user to a safe landing page or search interface.

## Additional Context

### Dependencies
- `next/cache`
- `better-sqlite3`

### Notes
- Pastikan pengerjaan ini tetap mempertahankan performa *Initial Server Response* di bawah 2 detik.
- Caching `unstable_cache` harus diuji dengan cara mengubah data di database dan memastikan perubahan muncul setelah revalidation window.
