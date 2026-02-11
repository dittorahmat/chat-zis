---
title: 'Chat-ZIS Citation UI & Dalil Markers'
slug: 'chat-zis-citation-ui'
created: '2026-01-30'
status: 'ready-for-dev'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Vercel AI SDK', 'Shadcn UI', 'Framer Motion', 'Regex']
files_to_modify: ['src/app/api/chat/route.ts', 'src/components/chat/chat-bubble.tsx', 'src/lib/ai/prompts.ts', 'src/components/chat/chat-window.tsx', 'src/db/schema.ts']
code_patterns: ['Markdown-style Tag Parsing [^ID:Page]', 'Metadata Stream Mapping', 'Popover UI Interaction', 'Footnote System (Footer-based)', 'Visual Glow for Scriptures']
test_patterns: ['Citation parsing accuracy tests (including multi-digit IDs)', 'Metadata mapping consistency tests']
---

# Tech-Spec: Chat-ZIS Citation UI & Dalil Markers

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki butuh verifikasi bahwa jawaban AI bener-bener berasal dari rujukan resmi lembaga, bukan sekadar opini AI. Tanpa penanda rujukan yang jelas, tingkat kepercayaan muzakki terhadap bot akan rendah, terutama menyangkut hukum-hukum syariah yang sensitif.

### Solution

Implementasi parsing UI di gelembung chat untuk mendeteksi tag rujukan dari AI (format `[^ID:Page]`) dan mengubahnya menjadi **Citation Badge** yang estetik. Badge ini terhubung dengan metadata rujukan yang dikirim via stream data, memungkinkan muzakki melihat judul dokumen rujukan melalui popover dan daftar kaki (footnotes) di bawah pesan. Mendukung penekanan visual (glow) untuk rujukan dari kitab suci/hadits.

### Scope

**In Scope:**
- Penambahan kolom `category` di tabel `tenant_documents` untuk membedakan SOP vs Dalil.
- Prompt engineering untuk memaksa Gemini menggunakan format tag `[^ID:Page]`.
- Pengiriman 'Source Mapping' (JSON) melalui `StreamData` di API Chat.
- Pembuatan komponen `CitationBadge` menggunakan Shadcn Popover dengan efek glow.
- Parsing teks chat menggunakan Regex yang efisien untuk streaming (string-to-array).
- Implementasi **Footnotes List** di bagian bawah gelembung chat asisten.

**Out of Scope:**
- Pratinjau (preview) isi file PDF secara langsung.

## Context for Development

### Codebase Patterns

- **Metadata-Driven UI:** Memanfaatkan `data` stream dari `useChat` untuk sinkronisasi ID tag dengan judul file asli.
- **Precision Parsing:** Menangani ID rujukan multi-digit (e.g. `[^10]`).
- **Accessbile Icons:** Menggunakan icon `Book` Lucide dengan area klik yang nyaman.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/components/chat/chat-bubble.tsx` | Tempat utama integrasi parser dan UI rujukan. |
| `src/app/api/chat/route.ts` | Integrasi metadata source mapping. |
| `src/lib/ai/prompts.ts` | Update instruksi format kutipan. |

### Technical Decisions

- **Regex Format:** `/\[\^(\d+)(?::([^\]]*))?\]/g` untuk menangkap ID dan informasi halaman opsional secara akurat.
- **Visual Distinction:** Rujukan kategori 'scripture' mendapatkan border oranye lembut (glow).
- **Stream Stability:** Tag hanya diubah menjadi komponen jika sudah tertutup sempurna `]`.

## Implementation Plan

### Tasks

- [ ] Task 1: Update Database Schema (Document Categories)
  - File: `src/db/schema.ts`
  - Action: Tambahkan kolom `category` (enum: 'official', 'scripture') ke tabel `tenant_documents`.
- [ ] Task 2: Inject Source Mapping in API Route
  - File: `src/app/api/chat/route.ts`
  - Action: Saat mengambil `activeDocs`, buat mapping `sourceMap` (ID -> {name, category}). Kirim via `data.append()`.
- [ ] Task 3: Develop CitationBadge Component
  - File: `src/components/chat/citation-badge.tsx`
  - Action: UI badge Emerald dengan Shadcn Popover. Implementasi logika `glow` jika category === 'scripture'.
- [ ] Task 4: UI Text Parser (Streaming Safe)
  - File: `src/components/chat/chat-bubble.tsx`
  - Action: Implementasi logic memecah string menjadi array of React nodes menggunakan Regex.
- [ ] Task 5: Footnotes List Implementation
  - File: `src/components/chat/chat-bubble.tsx`
  - Action: Ekstrak semua rujukan unik dan tampilkan di footer bubble.
- [ ] Task 6: System Prompt & Metadata State
  - File: `src/lib/ai/prompts.ts`, `src/components/chat/chat-window.tsx`
  - Action: Instruksikan Gemini soal format tag. Simpan sourceMap di state ChatWindow.

### Acceptance Criteria

- [ ] AC 1: Given a bot response with `[^1:12]`, when rendered, then it shows a small book icon with ID "1".
- [ ] AC 2: Given a citation from a 'scripture' document, when displayed, then the badge has a subtle orange glow.
- [ ] AC 3: Given multiple citations (e.g. [^1], [^2]), when viewing the bottom of the message, then both sources are listed in the Footnotes.
- [ ] AC 4: Given a citation ID like `[^10]`, when parsed, then the entire ID "10" is captured correctly (not just "1").
- [ ] AC 5: Given a streaming tag like `[^1:`, when rendering, then it remains as plain text until the closing `]` appears.

## Additional Context

### Dependencies
- `ai`
- `framer-motion`
- `lucide-react`

### Notes
- Pastikan warna `emerald-100` digunakan untuk badge rujukan lembaga.
- Fitur ini mengunci aspek "Trust" dalam aplikasi Chat-ZIS.
