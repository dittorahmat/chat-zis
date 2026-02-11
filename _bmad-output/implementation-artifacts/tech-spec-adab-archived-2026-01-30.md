---
title: 'Chat-ZIS Adab Agreement & Disclaimer'
slug: 'chat-zis-adab-agreement'
created: '2026-01-30'
status: 'in-progress'
stepsCompleted: [1, 2]
tech_stack: ['Next.js 15', 'Shadcn UI', 'Drizzle ORM', 'localStorage']
files_to_modify: ['src/db/schema.ts', 'src/app/[tenantSlug]/page.tsx', 'src/components/chat/adab-modal.tsx', 'src/hooks/use-adab.ts']
code_patterns: ['Multi-step Modal', 'Persistence with Versioning', 'Conditional UI Gating']
test_patterns: ['Modal visibility tests', 'LocalStorage persistence tests']
---

# Tech-Spec: Chat-ZIS Adab Agreement & Disclaimer

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki membutuhkan "Akad" atau kesepahaman di awal percakapan untuk mengatur ekspektasi mengenai batasan asisten AI, menekankan kejujuran input, dan memberikan ketenangan batin mengenai privasi data.

### Solution

Implementasi modal pop-up hangat (3-step flow) menggunakan Shadcn Dialog. Modal ini mencakup sapaan spiritual (Basmalah), janji privasi (Zero-Knowledge), dan konfirmasi akad. Status persetujuan disimpan di `localStorage` dengan sistem versioning agar muzakki hanya perlu menyetujui sekali (per versi akad).

### Scope

**In Scope:**
- Penambahan kolom `adab_agreement_text` di tabel `tenants` untuk teks dinamis per lembaga.
- Pembuatan komponen `AdabModal` dengan alur 3 langkah (Greeting -> Privacy/Data -> Final Akad).
- Implementasi `useAdab` hook untuk mengelola state `localStorage` (key: `zis_adab_v1`).
- Mekanisme gating: Input chat tetap *disabled* dan `PrivacyShield` tidak aktif sampai muzakki klik "Bismillah, Mulai".
- Tampilan responsif yang dioptimalkan untuk layar mobile (Ibu Aminah).

**Out of Scope:**
- Penandatanganan kontrak hukum formal (e-signature).
- Halaman syarat dan ketentuan (T&C) yang panjang dan kompleks.

## Context for Development

### Codebase Patterns

- **Multi-step Flow:** Menggunakan state lokal dalam komponen modal untuk transisi antar langkah akad.
- **Versioning Logic:** Pengecekan versi di `localStorage` (misal: `v1.0`) untuk memaksa persetujuan ulang jika ada perubahan kebijakan besar.
- **Dynamic Content:** Konten modal ditarik dari `tenantConfig` yang sudah disiapkan di Story 1.2.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/db/schema.ts` | Untuk penambahan kolom teks akad. |
| `src/components/chat/chat-header.tsx` | Titik integrasi aktivasi Privacy Badge. |
| `ux-design-specification.md` | Panduan visual "Warm Emerald" dan tone suara ustadz. |

### Technical Decisions

- **LocalStorage vs SessionStorage:** Dipilih `localStorage` untuk kenyamanan muzakki agar tidak perlu setuju ulang setiap hari, namun dengan mekanisme *version check* untuk keamanan regulasi.
- **Server-to-Client Data:** Teks akad ditarik dari Server Component (Layout) dan dilempar sebagai props ke Client Component (Modal).

## Implementation Plan

### Tasks

(TBD in Step 3)

### Acceptance Criteria

(TBD in Step 3)

## Additional Context

### Dependencies

- `framer-motion` (untuk animasi transisi langkah modal - opsional tapi disarankan Sally).
- `lucide-react` (icon `HandHeart`, `ShieldCheck`).

### Testing Strategy

- Verifikasi modal muncul otomatis untuk user baru.
- Verifikasi modal TIDAK muncul untuk user yang sudah setuju (di versi yang sama).
- Verifikasi tombol chat tidak bisa diklik sebelum modal ditutup dengan sukses.

### Notes

Gunakan bahasa yang sangat empatik dan spiritual sesuai persona "Ustadz Hangat".
