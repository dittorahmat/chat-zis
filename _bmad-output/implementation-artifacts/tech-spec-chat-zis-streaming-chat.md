---
title: 'Chat-ZIS Streaming Chat Interface'
slug: 'chat-zis-streaming-chat'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Vercel AI SDK', '@ai-sdk/google', 'framer-motion', 'sessionStorage']
files_to_modify: ['src/app/api/chat/route.ts', 'src/lib/ai/prompts.ts', 'src/components/chat/chat-window.tsx', 'src/components/chat/chat-bubble.tsx', 'src/components/chat/chat-input.tsx', 'src/lib/ai/config.ts']
code_patterns: ['streamText with Gemini 2.5 Flash', 'useChat Hook with Persistence', 'System Prompting (Ustadz Persona)', 'Metadata Streaming (StreamData)', 'Context-aware Status Markers', 'Temperature 0.4 Control']
test_patterns: ['Mid-stream disconnect recovery tests', 'System prompt hallucination checks']
---

# Tech-Spec: Chat-ZIS Streaming Chat Interface

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki membutuhkan interaksi yang responsif (<2 detik) dan terasa hidup. Interaksi kaku tanpa aliran teks merusak rasa keterhubungan spiritual. Diperlukan antarmuka streaming dengan persona yang hangat, konsisten, dan tahan banting terhadap gangguan koneksi.

### Solution

Integrasi Vercel AI SDK dengan Gemini 2.5 Flash (`temperature: 0.4`) untuk menghasilkan respon teks yang mengalir secara real-time. Implementasi mencakup sistem prompt "Ustadz Hangat" yang peka konteks, penanganan riwayat chat (10-15 pesan terakhir) di `sessionStorage`, dan UI yang intuitif dengan auto-scroll serta deteksi koneksi terputus.

### Scope

**In Scope:**
- Setup Vercel AI SDK dan konfigurasi Gemini 2.5 Flash dengan parameter terkontrol (`temperature: 0.4`).
- Pembuatan `src/lib/ai/prompts.ts` dengan instruksi persona ustadz dan penanganan awal slang numeral.
- API Route `chat` dengan dukungan `experimental_StreamData` dan masking PII ulang pada riwayat pesan.
- UI `ChatWindow` dengan fitur:
    - Smart Status Markers ("Ustadz sedang menyimak..." -> "Ustadz sedang menjawab...").
    - Auto-scroll to bottom dengan tombol manual fallback.
    - Tombol "Stop Generation" dan AbortController.
    - Input character limit 1000 char.
- Integrasi `sessionStorage` untuk persistensi riwayat chat per tab.
- Penanganan visual untuk *Mid-stream disconnect* (label "Koneksi Terputus").

**Out of Scope:**
- Implementasi logika hitung zakat mandiri oleh AI (AI dilarang menghitung angka mentah).

## Context for Development

### Codebase Patterns

- **Metadata-Ready Stream:** Menggunakan `StreamData` agar teks dan JSON metadata bisa mengalir bersamaan.
- **Controlled Generation:** Mengunci model agar tidak melakukan estimasi angka slang sebelum divalidasi oleh sistem.
- **Accessibility Speed:** Mengatur kecepatan streaming agar nyaman dibaca oleh lansia (smooth chunking).

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/lib/security/pii-masker.ts` | Untuk masking ulang riwayat pesan sebelum dikirim ke AI. |
| `src/hooks/use-unmask.ts` | Untuk unmasking respon bot di sisi klien. |
| `architecture.md` | Target latensi dan integritas data. |

### Technical Decisions

- **Temperature 0.4:** Keseimbangan antara empati bahasa dan akurasi logika (mencegah kreativitas berlebih).
- **Context Window:** Mengirimkan 10-15 pesan terakhir untuk menjaga memori percakapan (stateful interaction).
- **Non-blocking Stream:** Memastikan response headers menyertakan `X-Content-Type-Options: nosniff`.

## Implementation Plan

### Tasks

- [ ] Task 1: Instalasi AI SDK & Google Provider
  - Action: `npm install ai @ai-sdk/google`.
- [ ] Task 2: AI Configuration Utility
  - File: `src/lib/ai/config.ts`
  - Action: Inisialisasi Google provider dengan API Key dan parameter default (`temperature: 0.4`).
- [ ] Task 3: Definisi Persona "Ustadz Hangat"
  - File: `src/lib/ai/prompts.ts`
  - Action: Buat `SYSTEM_PROMPT` yang mencakup salam islami, batasan topik, dan larangan estimasi angka slang secara mandiri.
- [ ] Task 4: Upgrade API Chat ke Streaming (with Re-masking)
  - File: `src/app/api/chat/route.ts`
  - Action: Implementasi `streamText`. Pastikan riwayat pesan (`messages` array) di-masking ulang sebelum dikirim. Tambahkan `StreamData`.
- [ ] Task 5: UI Chat Bubble with Unmasking
  - File: `src/components/chat/chat-bubble.tsx`
  - Action: Gunakan `framer-motion` untuk animasi spring. Bungkus konten pesan dengan `useUnmask`.
- [ ] Task 6: Chat Window with useChat & Persistence
  - File: `src/components/chat/chat-window.tsx`
  - Action: Integrasi `useChat` dengan `id` dinamis berbasis tenant. Simpan riwayat di `sessionStorage`.
- [ ] Task 7: Auto-scroll, Stop Logic & Status Markers
  - File: `src/components/chat/chat-window.tsx`
  - Action: Implementasi `useEffect` untuk auto-scroll. Tambahkan tombol "Scroll to Bottom" manual. Buat transisi teks status cerdas.
- [ ] Task 8: Connection Error & Character Limit UI
  - File: `src/components/chat/chat-input.tsx`
  - Action: Tambahkan counter 1000 char. Implementasi label visual jika streaming terputus di tengah jalan.

### Acceptance Criteria

- [ ] AC 1: Given a user message, when Gemini responds, then the first character appears in < 2 seconds.
- [ ] AC 2: Given a streaming response, when user clicks "Stop", then generating process and data transfer immediately cease.
- [ ] AC 3: Given a refresh or tab switch, when returning, then chat history is fully restored from `sessionStorage`.
- [ ] AC 4: Given a mention of "1.5jt", when Gemini responds, then it acknowledges the value but does NOT attempt to calculate zakat totals.
- [ ] AC 5: Given a connection drop, when streaming, then the UI displays a polite "Koneksi Terputus" indicator at the end of the partial message.

## Additional Context

### Dependencies
- `ai`, `@ai-sdk/google`
- `nanoid` (for message IDs)

### Testing Strategy
- Load testing untuk pesan panjang guna memastikan kestabilan streaming.
- Manual test: Mencoba memutus internet saat bot sedang mengetik.

### Notes
- Pastikan `GOOGLE_GENERATIVE_AI_API_KEY` ada di `.env.local`.
- Gunakan `emerald-600` untuk status "Ustadz sedang menjawab...".
