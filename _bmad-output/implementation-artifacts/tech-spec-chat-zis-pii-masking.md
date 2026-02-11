---
title: 'Chat-ZIS PII Masking Middleware'
slug: 'chat-zis-pii-masking'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'TypeScript', 'Regex', 'sessionStorage', 'React Context']
files_to_modify: ['src/lib/security/pii-masker.ts', 'src/lib/security/secure-logger.ts', 'src/app/api/chat/route.ts', 'src/components/chat/message-list.tsx', 'src/components/chat/chat-input.tsx', 'src/hooks/use-unmask.ts']
code_patterns: ['Regex Sanitization (Non-greedy)', 'Transparent Masking (Server-side)', 'Reverse Masking (useUnmask Hook)', 'Secure Logging Singleton', 'sessionStorage with Key Rotation']
test_patterns: ['Red Team PII pattern tests', 'Currency exclusion tests', 'Performance stress tests']
---

# Tech-Spec: Chat-ZIS PII Masking Middleware

**Created:** 2026-01-30

## Overview

### Problem Statement

Data pribadi muzakki (Nomor HP, Nama, Rekening) berisiko terekspos ke model AI pihak ketiga (Gemini) selama proses konsultasi, yang melanggar prinsip privasi dan kepatuhan UU PDP.

### Solution

Implementasi layer keamanan "Transparent Masking" bolak-balik yang berperforma tinggi. Sistem otomatis mensensor data sensitif menggunakan placeholder deskriptif sebelum dikirim ke Gemini. Respon dari Gemini yang mengandung placeholder akan ditukar kembali (Reverse Masking) secara otomatis di UI menggunakan custom hook `useUnmask` dan data asli yang disimpan aman di `sessionStorage` dengan mekanisme rotasi kunci.

### Scope

**In Scope:**
- Pembuatan utility `pii-masker.ts` dengan pola Regex non-greedy untuk: Nomor HP Indonesia, Email, dan Nomor Rekening (10-16 digit).
- Implementasi logika "Context-Aware Masking" (mengecualikan angka nominal dengan prefix Rp/IDR).
- Optimasi performa: Short-circuiting untuk pesan pendek (<5 char) dan pemrosesan asinkron.
- Integrasi Masking pada API Route `src/app/api/chat`.
- Pembuatan `secure-logger.ts` untuk memfilter PII dari log server VPS.
- Implementasi `useUnmask` Hook di sisi klien untuk otomatisasi reverse masking.
- UI Reminder (Emerald Tooltip) dan **Privacy Shield Badge** di header chat.

**Out of Scope:**
- Sensor data di dalam file PDF yang di-upload (Epic 4).

## Context for Development

### Codebase Patterns

- **Placeholder Descriptive:** Format `[USER_PHONE]`, `[USER_NAME]`, `[BANK_ACCOUNT]`.
- **Performance First:** Masking tidak boleh memblokir main thread Node.js.
- **Session Security:** `sessionStorage` menggunakan dynamic encryption key yang di-rotate setiap page load.
- **Privacy Trust:** UI memberikan indikasi visual (Badge) bahwa sensor aktif.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/middleware.ts` | Header keamanan tambahan. |
| `architecture.md` | Kebijakan "Zero-Knowledge State". |

### Technical Decisions

- **Async Processing:** Logika masking di server dibungkus dalam `Promise` untuk skalabilitas.
- **Hook-based Unmasking:** Seluruh render teks bot wajib melalui `useUnmask` untuk menjaga konsistensi personalsisasi.
- **Non-greedy Regex:** Mencegah "over-masking" pada kalimat panjang yang mengandung banyak fragmen menyerupai PII.

## Implementation Plan

### Tasks

- [ ] Task 1: Core Masker Utility (Async & Optimized)
  - File: `src/lib/security/pii-masker.ts`
  - Action: Implementasi `maskPII` asinkron dengan regex non-greedy. Tambahkan short-circuiting logic.
- [ ] Task 2: Secure Logger Implementation
  - File: `src/lib/security/secure-logger.ts`
  - Action: Buat wrapper `secureLog` yang otomatis memanggil masker sebelum output ke terminal.
- [ ] Task 3: Server-side API Integration
  - File: `src/app/api/chat/route.ts`
  - Action: Terapkan `maskPII` pada seluruh pesan user sebelum diteruskan ke SDK Gemini.
- [ ] Task 4: Client-side Session Mapping with Key Rotation
  - File: `src/lib/security/session-mapping.ts`
  - Action: Implementasi storage di `sessionStorage` dengan Base64 + random session key yang baru setiap load.
- [ ] Task 5: useUnmask Hook & UI Integration
  - File: `src/hooks/use-unmask.ts`, `src/components/chat/message-list.tsx`
  - Action: Buat hook sentral untuk menukar placeholder. Terapkan pada komponen list pesan.
- [ ] Task 6: Privacy Shield UI (Badge & Tooltip)
  - File: `src/components/chat/chat-header.tsx`, `src/components/chat/chat-input.tsx`
  - Action: Tambahkan ikon gembok Emerald di header. Implementasi tooltip hijau lembut saat input sensitif terdeteksi.
- [ ] Task 7: Red Team & Performance Testing
  - File: `src/lib/security/pii-masker.test.ts`
  - Action: Tes validasi pola PII dan pastikan overhead waktu masking < 50ms.

### Acceptance Criteria

- [ ] AC 1: Given a long message, when processed, then the non-greedy regex correctly identifies only specific PII fragments.
- [ ] AC 2: Given a bot response containing `[USER_NAME]`, when rendered via `useUnmask`, then the real name is displayed without flickering.
- [ ] AC 3: Given multiple tabs, when accessing Chat-ZIS, then each tab maintains its own isolated session key for storage.
- [ ] AC 4: Given the chat header, when looking at the top right, then the "Privacy Shield Badge" is visible and clickable.
- [ ] AC 5: Given a currency string "Rp 50.000.000", when masked, then it remains completely untouched.

## Additional Context

### Dependencies
- `nanoid` (for unique session keys)
- Native Web Storage & Crypto API

### Notes
- Keamanan ini dirancang untuk kepatuhan UU PDP dan kenyamanan muzakki.
- Gunakan warna `emerald-50` untuk background tooltip agar tetap "Warm" sesuai branding.
