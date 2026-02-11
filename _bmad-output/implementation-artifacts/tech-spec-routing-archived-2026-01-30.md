---
title: 'Chat-ZIS Multi-tenancy & Institution Routing'
slug: 'chat-zis-multi-tenancy'
created: '2026-01-29'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'TypeScript', 'Drizzle ORM', 'better-sqlite3', 'React Context']
files_to_modify: ['src/middleware.ts', 'src/app/[tenantSlug]/layout.tsx', 'src/app/[tenantSlug]/page.tsx', 'src/hooks/use-tenant.ts', 'src/components/providers/tenant-provider.tsx', '.env.example']
code_patterns: ['Dynamic Routes ([slug])', 'Next.js Middleware', 'React Context Provider', 'unstable_cache for DB config', 'Next.js Metadata API']
test_patterns: ['Tenant resolution integration tests', 'Middleware slug normalization tests']
---

# Tech-Spec: Chat-ZIS Multi-tenancy & Institution Routing

**Created:** 2026-01-29

## Overview

### Problem Statement

Sistem harus bisa melayani banyak lembaga ZIS melalui URL slug dinamis (SaaS mode) atau mengacu pada konfigurasi tunggal (Standalone mode) secara transparan dan aman.

### Solution

Implementasi Middleware Next.js untuk ekstraksi slug dan deteksi mode view (widget vs standalone). Data lembaga akan di-cache untuk performa dan disebarkan ke seluruh aplikasi melalui `TenantProvider` (React Context) untuk branding dinamis (warna/logo).

### Scope

**In Scope:**
- Setup Dynamic Routing `src/app/[tenantSlug]`.
- Implementasi Middleware untuk normalisasi slug (lowercase) dan deteksi `MULTITENANCY_ENABLED`.
- Penanganan mode `?view=widget` untuk layout minimalis (custom scrollbar, no headers).
- Pembuatan `TenantProvider` menggunakan pola Server-to-Client component untuk distribusi state lembaga.
- Integrasi `unstable_cache` dengan fallback ke `DEFAULT_INSTITUTION_SLUG` jika DB gagal.
- Implementasi Metadata API untuk dynamic title dan favicon per lembaga.
- Redirect otomatis dari root `/` ke daftar lembaga (jika SaaS aktif).

**Out of Scope:**
- Pembuatan dashboard admin untuk pendaftaran lembaga (Phase 2).
- Integrasi Payment Gateway per lembaga (Phase 2).

## Context for Development

### Codebase Patterns

- **Dynamic Identity:** Warna primer dan sekunder disuntikkan sebagai CSS Variables ke tag `body` di Server Layout.
- **Middleware Guard:** Middleware memvalidasi eksistensi slug di database sebelum meneruskan request.
- **Lowercase Enforcement:** Seluruh interaksi slug dipaksa menjadi lowercase di level router dan middleware.
- **Resilience:** Menggunakan fallback ke konfigurasi default jika koneksi database SQLite terinterupsi.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/db/schema.ts` | Referensi kolom tabel `tenants`. |
| `src/db/index.ts` | Client DB (Singleton) untuk pengambilan data config. |
| `_bmad-output/planning-artifacts/architecture.md` | Keputusan arsitektur SaaS vs Standalone. |

### Technical Decisions

- **Routing:** Menggunakan folder `src/app/[tenantSlug]` untuk membungkus seluruh fitur chat.
- **Metadata API:** Digunakan di `layout.tsx` untuk mengubah judul tab dan favicon secara dinamis berdasarkan logo lembaga.
- **Widget Detection:** Parameter `?view=widget` dideteksi di level middleware dan diteruskan via header `x-view-mode`.

## Implementation Plan

### Tasks

- [ ] Task 1: Update `.env.example` & `.env.local`
  - File: `.env.example`
  - Action: Tambahkan `DEFAULT_INSTITUTION_SLUG="baznas"` dan deskripsi penggunaan toggle multitenancy.
- [ ] Task 2: Implementasi Middleware Routing
  - File: `src/middleware.ts`
  - Action: Ekstrak slug dari URL, normalisasi ke lowercase. Cek `MULTITENANCY_ENABLED`. Jika non-SaaS, arahkan semua request ke default config. Suntikkan `x-tenant-slug` dan `x-view-mode` ke headers.
- [ ] Task 3: Data Fetching with Caching (lib/tenants)
  - File: `src/lib/tenants.ts`
  - Action: Implementasi `getTenantBySlug` menggunakan `unstable_cache`. Tambahkan logika fallback ke `DEFAULT_INSTITUTION_SLUG` jika query gagal atau database terkunci.
- [ ] Task 4: Setup Dynamic Layout & Branding
  - File: `src/app/[tenantSlug]/layout.tsx`
  - Action: Ambil data lembaga di server component. Inject CSS variables (`--primary`, dll) langsung ke atribut style `body`. Gunakan Metadata API untuk title/favicon.
- [ ] Task 5: Implementasi TenantProvider (Context)
  - File: `src/components/providers/tenant-provider.tsx`, `src/hooks/use-tenant.ts`
  - Action: Buat context untuk menyimpan data lembaga (nama, logo, config). Bungkus root layout dengan provider ini.
- [ ] Task 6: Widget View Logic
  - File: `src/app/[tenantSlug]/layout.tsx`, `src/app/globals.css`
  - Action: Jika `view=widget` terdeteksi, sembunyikan navigasi utama. Tambahkan CSS utility untuk scrollbar tipis (estetik) khusus mode widget.
- [ ] Task 7: Root Redirect Logic
  - File: `src/app/page.tsx`
  - Action: Jika SaaS aktif, redirect `/` ke `/explore` atau halaman pencarian lembaga (placeholder).

### Acceptance Criteria

- [ ] AC 1: Given `MULTITENANCY_ENABLED=true`, when accessing `/BAZNAS`, then the browser redirects to or loads `/baznas` (lowercase) with BAZNAS branding.
- [ ] AC 2: Given a request with `?view=widget`, when the page loads, then the main header/footer are hidden and a custom thin scrollbar is visible.
- [ ] AC 3: Given the Metadata API, when inspecting the browser tab, then the title matches "Chat Konsultasi - [Institution Name]" and the favicon uses the institution's logo.
- [ ] AC 4: Given a database failure, when a user accesses a valid slug, then the system falls back to the `DEFAULT_INSTITUTION_SLUG` config instead of showing a 500 error.
- [ ] AC 5: Given the `useTenant` hook, when called in any client component, then it returns the correct logo URL and institution name without flickering.

## Additional Context

### Dependencies

- `next/cache` (unstable_cache)
- `better-sqlite3`

### Testing Strategy

- Unit test middleware untuk memastikan pengubahan casing slug.
- Integration test untuk memvalidasi keberadaan CSS variables di elemen `body`.

### Notes

- Pastikan `nanoid` digunakan secara konsisten jika ada pembuatan data tenant baru di langkah testing.
- Caching `unstable_cache` harus memiliki tag `tenants` agar bisa di-invalidate di masa depan.