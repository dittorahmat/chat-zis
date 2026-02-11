---
title: 'Chat-ZIS Citation Guardian: PDF Knowledge Injection'
slug: 'chat-zis-knowledge-injection'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Gemini File API', 'Drizzle ORM', 'Server Actions', 'Shadcn UI']
files_to_modify: ['src/db/schema.ts', 'src/app/[tenantSlug]/admin/page.tsx', 'src/app/api/chat/route.ts', 'src/components/chat/chat-header.tsx', 'src/lib/ai/knowledge-actions.ts']
code_patterns: ['Multi-tenant Document Isolation', 'GoogleAIFileManager Integration', 'Server Action File Pipe', 'Health Indicator UI', 'Safe Password Isolation']
test_patterns: ['File upload validation tests', 'Cross-tenant access prevention tests', 'Grounding adherence tests']
---

# Tech-Spec: Chat-ZIS Citation Guardian: PDF Knowledge Injection

**Created:** 2026-01-30

## Overview

### Problem Statement

Lembaga ZIS membutuhkan cara mandiri untuk mengunggah dokumen rujukan resmi (PDF) agar AI Gemini memberikan jawaban yang sesuai dengan aturan fikih spesifik lembaga tersebut (Grounding). Tanpa rujukan mandiri, AI berisiko memberikan jawaban umum yang mungkin bertentangan dengan kebijakan internal lembaga.

### Solution

Implementasi halaman admin minimalis per lembaga (`/[slug]/admin`) yang dilindungi password per tenant. Pengurus lembaga dapat mengunggah PDF rujukan yang akan diteruskan langsung ke Gemini File API menggunakan Server Actions. Metadata rujukan disimpan di database untuk memastikan isolasi pengetahuan antar lembaga (BAZNAS hanya merujuk dokumen BAZNAS).

### Scope

**In Scope:**
- Penambahan tabel `tenant_documents` untuk melacak rujukan per lembaga.
- Pembuatan Admin Route `/[tenantSlug]/admin` dengan proteksi password per tenant.
- Integrasi **GoogleAIFileManager** untuk upload, delete, dan monitoring status file di Gemini.
- Fitur Dashboard Admin: List rujukan, Hapus permanen, dan Toggle Aktif/Non-aktif.
- **Knowledge Health Indicator:** Indikator visual (Buku Emerald) di chat muzakki jika rujukan aktif.
- Logika Gating: Maksimal 5 file per lembaga, masing-masing maks 10MB.

**Out of Scope:**
- OCR untuk file gambar.
- Fitur anotasi PDF di dalam browser.

## Context for Development

### Codebase Patterns

- **Zero-Storage Architecture:** File PDF dipipa langsung ke Gemini File API tanpa disimpan permanen di disk lokal VPS.
- **Tenant Sovereignty:** Pencarian rujukan wajib difilter berdasarkan `tenantId`.
- **Honest AI Persona:** Bot wajib mengakui jika jawaban tidak ditemukan di rujukan lembaga (Wallahu A'lam).

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/app/api/chat/route.ts` | Integrasi rujukan ke dalam prompt AI. |
| `src/db/schema.ts` | Skema metadata dokumen. |
| `src/components/chat/chat-header.tsx` | Tempat health indicator rujukan ditampilkan. |

### Technical Decisions

- **Password Policy:** Menggunakan kolom `admin_password` di tabel `tenants` untuk isolasi akses dashboard.
- **Auto-Cleanup:** Menghapus file di server Google saat record dihapus dari database sistem.
- **File Limits:** 10MB per file untuk menjaga performa processing Gemini.

## Implementation Plan

### Tasks

- [ ] Task 1: Update Database Schema (Knowledge Base)
  - File: `src/db/schema.ts`
  - Action: Tambahkan tabel `tenant_documents` (id, tenant_id, google_file_uri, google_file_name, name, is_active). Tambahkan kolom `admin_password` di tabel `tenants`.
- [ ] Task 2: Gemini File API Server Actions
  - File: `src/lib/ai/knowledge-actions.ts`
  - Action: Implementasi `uploadDocument` dan `deleteDocument`. Gunakan `GoogleAIFileManager` dari `@google/generative-ai/server`.
- [ ] Task 3: Develop Admin UI (Login & Dashboard)
  - File: `src/app/[tenantSlug]/admin/page.tsx`
  - Action: Bangun UI login sederhana. Tampilkan tabel manajemen dokumen dengan fitur Hapus (Alert Dialog) dan Toggle Aktif.
- [ ] Task 4: Knowledge-Aware Chat API Integration
  - File: `src/app/api/chat/route.ts`
  - Action: Ambil `google_file_uri` aktif milik tenant dari database. Sertakan dalam array `experimental_attachments` pada `streamText` atau lampirkan metadata file.
- [ ] Task 5: UI Knowledge Health Indicator
  - File: `src/components/chat/chat-header.tsx`
  - Action: Gunakan state `hasActiveDocs`. Tampilkan ikon buku Emerald ("Rujukan Lembaga") atau ikon info abu ("Pengetahuan Umum").
- [ ] Task 6: Unit & Integration Testing
  - Action: Tes upload file besar, tes isolasi antar tenant, dan verifikasi bot merujuk file yang benar.

### Acceptance Criteria

- [ ] AC 1: Given a PDF upload, when processed via Admin UI, then it appears in the list with a valid Google File URI.
- [ ] AC 2: Given an admin deletes a file, when checked, then the record is removed from DB and `fileManager.deleteFile` is successfully called.
- [ ] AC 3: Given a chat session in /baznas, when active documents exist, then the header shows "Rujukan Lembaga" and AI answers based on those specific files.
- [ ] AC 4: Given an unauthorized user, when accessing `/[slug]/admin`, then they are prompted for a password before seeing any data.
- [ ] AC 5: Given a tenant without documents, when chatting, then the bot operates in "Pengetahuan Umum" mode gracefully.

## Additional Context

### Dependencies
- `@google/generative-ai`
- Shadcn `alert-dialog`, `table`, `input`, `switch`

### Notes
- Pastikan Gemini API Key memiliki akses ke Google AI Studio File API.
- Gunakan bahasa yang tenang di dashboard admin: "Kelola Rujukan Syariah Lembaga".
