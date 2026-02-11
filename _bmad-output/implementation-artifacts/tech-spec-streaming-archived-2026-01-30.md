---
title: 'Chat-ZIS Streaming Chat Interface'
slug: 'chat-zis-streaming-chat'
created: '2026-01-30'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'Vercel AI SDK', '@google/generative-ai', 'framer-motion', 'sessionStorage']
files_to_modify: ['src/app/api/chat/route.ts', 'src/lib/ai/prompts.ts', 'src/components/chat/chat-window.tsx', 'src/components/chat/chat-bubble.tsx', 'src/components/chat/message-list.tsx', 'package.json']
code_patterns: ['streamText Utility', 'useChat Hook with Persistence', 'System Prompting (Ustadz Persona)', 'Metadata Streaming (StreamData)', 'AbortController Handling']
test_patterns: ['Streaming latency tests', 'Abort generation tests', 'System prompt adherence validation']
---

# Tech-Spec: Chat-ZIS Streaming Chat Interface

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki membutuhkan interaksi yang responsif (<2 detik) dan terasa hidup. Chat kaku yang muncul sekaligus merusak rasa keterhubungan spiritual. Diperlukan antarmuka yang mengalir (streaming) dengan persona yang hangat dan empatik.

### Solution

Integrasi Vercel AI SDK dengan Gemini 2.5 Flash untuk menghasilkan respon teks yang mengalir secara real-time. Implementasi mencakup sistem prompt "Ustadz Hangat", penanganan riwayat chat di `sessionStorage` agar tahan refresh, dan UI yang intuitif dengan fitur auto-scroll serta tombol interupsi.

### Scope

**In Scope:**
- Setup Vercel AI SDK dan konfigurasi Google Generative AI provider.
- Pembuatan `src/lib/ai/prompts.ts` untuk manajemen persona "Ustadz Hangat".
- Implementasi API Route `chat` dengan dukungan `experimental_StreamData` untuk metadata masa depan.
- Pembuatan UI `ChatWindow` dengan fitur:
    - Typing Indicator & Status Markers (e.g., "Mencari rujukan...").
    - Auto-scroll to bottom saat streaming.
    - Tombol "Stop Generation".
    - Input character limit (max 1000 char).
- Integrasi `sessionStorage` untuk persistensi riwayat chat per tab browser.
- Penanganan koneksi terputus (Error Fallback) yang empatik.

**Out of Scope:**
- Integrasi Voice-to-Text (Epic 2 Story 2.4).
- Logika kalkulasi zakat (Epic 3).

## Context for Development

### Codebase Patterns

- **Metadata-Ready Stream:** Menggunakan `experimental_StreamData` agar teks chat dan data (JSON) bisa dikirim dalam satu aliran data tunggal.
- **Transparent Persistence:** Riwayat chat disinkronkan ke `sessionStorage` secara otomatis melalui hook `useChat`.
- **Spiritual Tone:** Seluruh respon bot wajib mengikuti panduan gaya bahasa di `prompts.ts`.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/app/api/chat/route.ts` | Titik integrasi API streaming. |
| `src/lib/security/pii-masker.ts` | Masking data sebelum dikirim ke AI. |
| `architecture.md` | Target latensi < 2 detik. |

### Technical Decisions

- **Vercel AI SDK:** Dipilih karena abstraksi yang kuat untuk pengolahan streaming di frontend.
- **AbortController:** Mencegah penggunaan kuota Gemini yang sia-sia.
- **Session Isolation:** `sessionStorage` menjamin privasi antar tab browser.

## Implementation Plan

### Tasks

- [ ] Task 1: Instalasi AI SDK Dependencies
  - Action: `npm install ai @ai-sdk/google`.
- [ ] Task 2: Definisi Persona "Ustadz Hangat"
  - File: `src/lib/ai/prompts.ts`
  - Action: Buat konstanta `SYSTEM_PROMPT` yang mendefinisikan nada bicara, penggunaan salam, dan batasan topik.
- [ ] Task 3: Upgrade API Chat ke Streaming
  - File: `src/app/api/chat/route.ts`
  - Action: Ganti `NextResponse.json` dengan `streamText`. Integrasikan `maskPII` pada input user. Tambahkan `experimental_StreamData` untuk mendukung metadata di masa depan.
- [ ] Task 4: UI Chat Bubble & Message List
  - File: `src/components/chat/chat-bubble.tsx`, `src/components/chat/message-list.tsx`
  - Action: Bangun komponen gelembung chat dengan animasi `framer-motion`. Implementasi `useUnmask` hook (dari Story 1.3) pada konten pesan asisten.
- [ ] Task 5: Implementasi Chat Window & useChat
  - File: `src/components/chat/chat-window.tsx`
  - Action: Gunakan hook `useChat` dari Vercel AI SDK. Konfigurasi `id` unik berbasis tenant untuk sinkronisasi `sessionStorage`.
- [ ] Task 6: Auto-scroll & Stop Logic
  - File: `src/components/chat/chat-window.tsx`
  - Action: Tambahkan `useEffect` dengan `scrollIntoView` untuk menjaga scroll tetap di bawah. Tampilkan tombol "Stop" saat status `isLoading` true.
- [ ] Task 7: Status Markers & Character Limit
  - File: `src/components/chat/chat-input.tsx`
  - Action: Tambahkan counter karakter (max 1000). Implementasi tampilan teks status (e.g., "Ustadz sedang mengetik...") berdasarkan state `isLoading`.

### Acceptance Criteria

- [ ] AC 1: Given a user sends a message, when processed by Gemini, then the response starts appearing in the UI in less than 2 seconds (streaming chunks).
- [ ] AC 2: Given a streaming response in progress, when the user clicks the "Stop" button, then the data stream is immediately terminated and no further text appears.
- [ ] AC 3: Given a chat session with history, when the browser page is refreshed, then the message history persists and is re-rendered correctly (sessionStorage).
- [ ] AC 4: Given a long user message, when typed, then the UI prevents input beyond 1000 characters and shows a visual warning.
- [ ] AC 5: Given a successful response, when inspected, then the bot uses the agreed-upon persona (e.g., starts with a greeting, uses polite Indonesian).

## Additional Context

### Dependencies
- `ai`
- `@ai-sdk/google`
- `framer-motion`

### Testing Strategy
- Load testing untuk melihat stabilitas streaming pada pesan > 500 kata.
- Verifikasi PII Masking tetap berjalan di terminal log (secureLog) saat streaming aktif.

### Notes
- Pastikan `GOOGLE_GENERATIVE_AI_API_KEY` sudah terkonfigurasi di `.env.local`.
- Metadata stream akan sangat berguna saat kita mengirimkan kartu dalil (Epic 3).