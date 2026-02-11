---
title: 'Chat-ZIS Adab Agreement & Disclaimer'
slug: 'chat-zis-adab-agreement'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Shadcn UI', 'Drizzle ORM', 'localStorage', 'framer-motion']
files_to_modify: ['src/db/schema.ts', 'src/app/[tenantSlug]/page.tsx', 'src/components/chat/akad-bubble.tsx', 'src/hooks/use-adab.ts', 'src/components/providers/adab-provider.tsx', 'src/components/chat/chat-header.tsx']
code_patterns: ['Inline Chat Opening (AkadBubble)', 'Persistence with Tenant-specific Versioning', 'Global Agreement Context', 'Framer-motion transitions (Banner)', 'Safe LocalStorage Pattern']
test_patterns: ['Bubble visibility logic tests', 'Cross-tenant agreement isolation tests', 'Private browsing fallback tests']
---

# Tech-Spec: Chat-ZIS Adab Agreement & Disclaimer

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki membutuhkan "Akad" atau kesepahaman di awal percakapan untuk mengatur ekspektasi mengenai batasan asisten AI (bukan fatwa final), menekankan kejujuran input, dan memberikan ketenangan batin mengenai privasi data. Pola Modal/Pop-up dirasa terlalu kaku dan mengganggu alur percakapan yang hangat.

### Solution

Implementasi **AkadBubble** sebagai pesan pembuka (opening chat) yang terintegrasi langsung di area pesan. Asisten menyapa secara hangat dan menyodorkan akad yang harus disetujui melalui tombol "Bismillah, Mulai". Status persetujuan disimpan di `localStorage` per lembaga. Seluruh UI chat (input) tetap terkunci sampai muzakki menyetujui akad ini.

### Scope

**In Scope:**
- Penambahan kolom `adabAgreementText` dan `customGreeting` dengan nilai default di tabel `tenants`.
- Pembuatan `AdabProvider` dan hook terpisah `src/hooks/use-adab.ts`.
- Pembuatan komponen `AkadBubble` dengan banner visual "Sedekah" dan transisi halus.
- Mekanisme gating: Mengunci input chat dan deaktifasi fungsionalitas asisten sampai akad disetujui.
- Isolasi persetujuan antar slug lembaga (Multi-tenant isolation).

**Out of Scope:**
- Penandatanganan dokumen hukum PDF (e-signature).

## Context for Development

### Codebase Patterns

- **Safe LocalStorage:** Pengecekan ketersediaan storage untuk mencegah crash di mode Private/Incognito.
- **Tenant-specific Persistence:** User harus setuju ulang jika berpindah lembaga menggunakan kunci `zis_agreement_[slug]_v1`.
- **Opening Flow:** AkadBubble menggantikan posisi pesan pertama asisten untuk mengalirkan percakapan secara natural.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/db/schema.ts` | Referensi kolom teks akad dan sapaan. |
| `src/components/chat/chat-window.tsx` | Logika integrasi bubble akad dalam list pesan. |
| `src/components/chat/akad-bubble.tsx` | Komponen visual akad inline. |

### Technical Decisions

- **Versioning:** `zis_agreement_${slug}_v1`.
- **Inline Gating:** Input chat `placeholder` dan `disabled` status dikendalikan oleh `isAgreed` state.
- **Visual Banner:** Menggunakan gambar rujukan `/images/sedekah.webp` untuk meningkatkan koneksi emosional di awal.

## Implementation Plan

### Tasks

- [x] Task 1: Update Database Schema & Seed (Done)
  - File: `src/db/schema.ts`
  - Action: Tambahkan kolom `adabAgreementText` dan `customGreeting` dengan default values.
- [x] Task 2: Create Adab Provider & Separate Hook (Done)
  - File: `src/components/providers/adab-provider.tsx`, `src/hooks/use-adab.ts`
  - Action: Implementasi context dengan logic reset state saat tenant berubah.
- [x] Task 3: Develop Inline AkadBubble (Done)
  - File: `src/components/chat/akad-bubble.tsx`
  - Action: Bangun UI pesan pembuka dengan banner gambar dan tombol persetujuan.
- [x] Task 4: Integrate UI Gating & Activation (Done)
  - File: `src/components/chat/chat-window.tsx`
  - Action: Hubungkan state `isAgreed` ke chat input dan list rendering.
- [x] Task 5: Sync Tech-Spec with Reality (Done)
  - Action: Perbarui dokumen spec dari pola Modal ke pola Bubble.

### Acceptance Criteria

- [x] AC 1: Given a fresh session, when the chat loads, then the AkadBubble appears as the first message.
- [x] AC 2: Given the opening bubble, when reading, then it displays the custom greeting and agreement text from the current tenant.
- [x] AC 3: Given the agreement is not yet clicked, then the chat input field is disabled and shows "Selesaikan Akad...".
- [x] AC 4: Given user clicks "Bismillah, Mulai", then the input field unlocks and the full chat history (if any) becomes visible.
- [x] AC 5: Given user moves from /baznas to /lazis, then they are presented with a NEW agreement for the new institution.

## Additional Context

### Dependencies
- `framer-motion`
- `lucide-react`

### Notes
- Teks akad kini bener-bener terasa seperti "Pembukaan Konsultasi" yang manusiawi.
