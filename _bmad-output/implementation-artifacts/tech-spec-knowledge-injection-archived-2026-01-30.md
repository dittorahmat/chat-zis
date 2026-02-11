---
title: 'Chat-ZIS Citation Guardian: PDF Knowledge Injection'
slug: 'chat-zis-knowledge-injection'
created: '2026-01-30'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'Gemini File API', 'Drizzle ORM', 'Server Actions', 'Shadcn UI']
files_to_modify: ['src/db/schema.ts', 'src/app/[tenantSlug]/admin/page.tsx', 'src/app/api/chat/route.ts', 'src/components/chat/chat-header.tsx']
code_patterns: ['Multi-tenant Document Isolation', 'GoogleAIFileManager Integration', 'Server Action File Pipe', 'Health Indicator UI']
test_patterns: ['File upload validation tests', 'Cross-tenant access prevention tests']
---

# Tech-Spec: Chat-ZIS Citation Guardian: PDF Knowledge Injection

**Created:** 2026-01-30

## Overview

### Problem Statement

Lembaga ZIS membutuhkan cara mandiri untuk mengunggah dokumen rujukan resmi (PDF) agar AI Gemini memberikan jawaban yang sesuai dengan aturan fikih spesifik lembaga tersebut (Grounding). Tanpa rujukan mandiri, AI berisiko memberikan jawaban umum yang mungkin bertentangan dengan kebijakan internal lembaga.

### Solution

Implementasi halaman admin minimalis per lembaga (`/[slug]/admin`) yang dilindungi password sederhana. Pengurus lembaga dapat mengunggah PDF rujukan yang akan diteruskan langsung ke Gemini File API. Metadata rujukan disimpan di database untuk memastikan isolasi pengetahuan antar lembaga (BAZNAS hanya merujuk dokumen BAZNAS).

### Scope

**In Scope:**
- Penambahan tabel `tenant_documents` untuk melacak rujukan per lembaga.
- Pembuatan Admin Route `/[tenantSlug]/admin` dengan proteksi password.
- Integrasi **GoogleAIFileManager** untuk upload, delete, dan monitoring status file di Gemini.
- Fitur Dashboard: List rujukan, Hapus, dan Toggle Aktif/Non-aktif.
- **Knowledge Health Indicator:** Indikator visual di chat muzakki jika bot menggunakan rujukan resmi vs pengetahuan umum.
- Logika Gating: Maksimal 5 file per lembaga, masing-masing maks 10MB.

**Out of Scope:**
- OCR untuk file gambar (hanya PDF).
- Dashboard admin super (pusat) untuk memantau seluruh lembaga.

## Context for Development

### Codebase Patterns

- **Zero-Storage Architecture:** File PDF dipipa langsung dari browser -> server (memory) -> Gemini File API tanpa disimpan di disk lokal VPS.
- **Tenant Sovereignty:** Pencarian rujukan wajib difilter berdasarkan `tenantId`.
- **Honest AI Persona:** Bot wajib mengakui jika jawaban tidak ditemukan di rujukan lembaga (Wallahu A'lam).

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/app/api/chat/route.ts` | Integrasi rujukan ke dalam prompt AI. |
| `src/db/schema.ts` | Skema metadata dokumen. |
| `src/components/chat/chat-header.tsx` | Tempat health indicator rujukan ditampilkan. |

### Technical Decisions

- **Password Isolation:** Field `adminPassword` di tabel `tenants` digunakan sebagai kunci akses dashboard per lembaga.
- **Auto-Cleanup:** Memanggil `deleteFile` di API Gemini saat record dihapus dari database internal.
- **Metadata Cache:** Status file (active/processing) di-cache untuk mempercepat respon chat.

## Implementation Plan

### Tasks

- [ ] Task 1: Update Database Schema (Knowledge Base)
  - File: `src/db/schema.ts`
  - Action: Tambahkan tabel `tenant_documents` (id, tenant_id, google_file_uri, name, size, is_active, expires_at). Tambahkan kolom `admin_password` di tabel `tenants`.
- [ ] Task 2: Implement Admin Route & Simple Protection
  - File: `src/app/[tenantSlug]/admin/page.tsx`
  - Action: Bangun UI login sederhana. Gunakan `sessionStorage` untuk menyimpan token akses admin sementara.
- [ ] Task 3: Gemini File API Server Action
  - File: `src/lib/ai/knowledge-actions.ts`
  - Action: Implementasi Server Action untuk upload ke `GoogleAIFileManager`. Sertakan validasi 10MB dan tipe PDF.
- [ ] Task 4: Develop Document Management Dashboard
  - File: `src/app/[tenantSlug]/admin/page.tsx`
  - Action: Tampilkan list dokumen. Implementasi fungsi Hapus (Alert Dialog) dan Toggle Aktif.
- [ ] Task 5: Knowledge-Aware Chat Integration
  - File: `src/app/api/chat/route.ts`
  - Action: Ambil list `google_file_uri` aktif milik tenant. Sertakan ke dalam payload `streamText` menggunakan properti `experimental_attachments` atau sistem prompt rujukan.
- [ ] Task 6: UI Knowledge Health Indicator
  - File: `src/components/chat/chat-header.tsx`
  - Action: Jika tenant memiliki dokumen aktif, tampilkan ikon buku hijau ("Rujukan Resmi"). Jika kosong, tampilkan "Pengetahuan Umum".

### Acceptance Criteria

- [ ] AC 1: Given a PDF file > 10MB, when uploaded via Admin UI, then it fails with a clear "File terlalu besar" error.
- [ ] AC 2: Given a valid PDF upload, when successful, then a new record appears in `tenant_documents` and the file is visible in the dashboard.
- [ ] AC 3: Given a chat session in /baznas, when bot answers, then it only uses documents belonging to BAZNAS (Multi-tenant isolation).
- [ ] AC 4: Given an admin deletes a document, when checked, then it is removed from BOTH the local database and Gemini File API.
- [ ] AC 5: Given a tenant with 0 documents, when muzakki opens chat, then the header shows "Mode: Pengetahuan Umum".

## Additional Context

### Dependencies
- `@google/generative-ai` (FileManager)
- Shadcn `alert-dialog`, `switch`, `table`

### Notes
- Pastikan Gemini API Key memiliki izin untuk menggunakan File API.
- File PDF yang di-upload harus bener-bener bersih dari malware (validasi tipe file ketat).
