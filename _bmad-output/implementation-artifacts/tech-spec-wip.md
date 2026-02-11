---
title: 'Chat-ZIS Citation UI & Dalil Markers'
slug: 'chat-zis-citation-ui'
created: '2026-01-30'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'Vercel AI SDK', 'Shadcn UI', 'Framer Motion', 'Regex']
files_to_modify: ['src/app/api/chat/route.ts', 'src/components/chat/chat-bubble.tsx', 'src/lib/ai/prompts.ts', 'src/components/chat/chat-window.tsx']
code_patterns: ['Markdown-style Tag Parsing [^ID:Page]', 'Metadata Stream Mapping', 'Popover UI Interaction', 'Footnote System (Footer-based)']
test_patterns: ['Citation parsing accuracy tests', 'Metadata mapping consistency tests']
---

# Tech-Spec: Chat-ZIS Citation UI & Dalil Markers

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki butuh verifikasi bahwa jawaban AI bener-bener berasal dari rujukan resmi lembaga, bukan sekadar opini AI. Tanpa penanda rujukan yang jelas, tingkat kepercayaan muzakki terhadap bot akan rendah, terutama menyangkut hukum-hukum syariah yang sensitif.

### Solution

Implementasi parsing UI di gelembung chat untuk mendeteksi tag rujukan dari AI (format `[^ID:Page]`) dan mengubahnya menjadi **Citation Badge** yang estetik. Badge ini terhubung dengan metadata rujukan yang dikirim via stream data, memungkinkan muzakki melihat judul dokumen rujukan melalui popover dan daftar kaki (footnotes) di bawah pesan.

### Scope

**In Scope:**
- Prompt engineering untuk memaksa Gemini menggunakan format tag `[^ID:Page]`.
- Pengiriman 'Source Mapping' (JSON) melalui `StreamData` di API Chat berdasarkan ID rujukan.
- Pembuatan komponen `CitationBadge` menggunakan Shadcn Popover.
- Parsing teks chat menggunakan Regex yang stabil (menangani tag setengah-ketik saat streaming).
- Implementasi **Footnotes List** di bagian bawah gelembung chat asisten.
- Animasi pemunculan badge menggunakan Framer Motion.

**Out of Scope:**
- Pratinjau (preview) isi file PDF secara langsung.

## Context for Development

### Codebase Patterns

- **Metadata-Driven UI:** Memanfaatkan `data` stream dari `useChat` untuk sinkronisasi ID tag dengan judul file asli.
- **Closed-Tag Parsing:** Badge rujukan hanya dirender jika tag sudah tertutup sempurna `]` untuk menjaga stabilitas UI saat streaming.
- **Accessbile Icons:** Menggunakan icon `Book` Lucide dengan area klik minimal 24px.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/components/chat/chat-bubble.tsx` | Tempat utama integrasi parser dan UI rujukan. |
| `src/app/api/chat/route.ts` | Integrasi metadata source mapping. |
| `src/lib/ai/prompts.ts` | Update instruksi format kutipan. |

### Technical Decisions

- **Regex Format:** `/\[\^(\d+):?([^\]]*)\]/g` untuk menangkap ID dan informasi halaman opsional.
- **Persistence:** Source map disimpan di state `ChatWindow` agar konsisten di seluruh gelembung chat dalam satu sesi.
- **Interaction:** Menggunakan **Popover** untuk detail rujukan cepat dan **Footnotes** untuk ringkasan di akhir pesan.

## Implementation Plan

### Tasks

- [ ] Task 1: Update System Prompt (Citation Format)
  - File: `src/lib/ai/prompts.ts`
  - Action: Tambahkan instruksi spesifik: "Gunakan format [^ID:Hal] untuk merujuk dokumen. Contoh: [^1:12]. Gunakan hanya ID yang tersedia di lampiran."
- [ ] Task 2: Inject Source Mapping in API Route
  - File: `src/app/api/chat/route.ts`
  - Action: Saat mengambil `activeDocs`, buat mapping `sourceMap` (ID -> {name, url}). Kirim mapping ini via `data.append()` di awal stream.
- [ ] Task 3: Develop CitationBadge Component
  - File: `src/components/chat/citation-badge.tsx` (or inside chat-bubble)
  - Action: UI badge Emerald kecil dengan Shadcn Popover. Tampilkan "Rujukan Resmi: [Nama File]" saat diklik.
- [ ] Task 4: UI Text Parser & Component Mapping
  - File: `src/components/chat/chat-bubble.tsx`
  - Action: Implementasi logic untuk memecah string pesan menjadi array text + component CitationBadge menggunakan Regex. Pastikan tag setengah-ketik tetap tampil sebagai teks biasa.
- [ ] Task 5: Implement Footnotes List
  - File: `src/components/chat/chat-bubble.tsx`
  - Action: Ekstrak semua rujukan unik dalam satu gelembung pesan dan tampilkan daftar ringkasnya di bagian bawah bubble (font kecil, italic).
- [ ] Task 6: Integrasi Metadata Mapping di Frontend
  - File: `src/components/chat/chat-window.tsx`
  - Action: Simpan data rujukan dari stream ke dalam state/context agar gelembung chat bisa menerjemahkan `ID` menjadi "Nama File".

### Acceptance Criteria

- [ ] AC 1: Given a bot response containing `[^1:12]`, when rendered, then it shows a small Emerald book icon with the text "1".
- [ ] AC 2: Given a user clicks the citation badge, when active, then a Popover appears showing the full title of the document (e.g., "Panduan Zakat BAZNAS.pdf").
- [ ] AC 3: Given multiple citations in one message, when viewing the bottom of the bubble, then a "Footnotes" section lists all unique sources used.
- [ ] AC 4: Given a streaming response, when a tag is only partially typed (e.g., `[^1:`), then the UI displays it as plain text and does not flicker or crash.
- [ ] AC 5: Given a citation ID that doesn't exist in the metadata, when rendered, then it displays a fallback label like "[Rujukan Umum]".

## Additional Context

### Dependencies
- `ai`
- `framer-motion`
- `lucide-react`

### Notes
- Pastikan warna `emerald-100` digunakan untuk badge agar tetap hangat.
- Integrasi ini menyatukan "Otak Syariah" (PDF) dengan "Antarmuka Ramah" (UI Chat).