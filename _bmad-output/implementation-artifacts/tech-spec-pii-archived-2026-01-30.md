---
title: 'Chat-ZIS PII Masking Middleware'
slug: 'chat-zis-pii-masking'
created: '2026-01-30'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'TypeScript', 'Regex', 'sessionStorage', 'React Context']
files_to_modify: ['src/lib/security/pii-masker.ts', 'src/lib/security/secure-logger.ts', 'src/app/api/chat/route.ts', 'src/components/chat/message-list.tsx', 'src/components/chat/chat-input.tsx']
code_patterns: ['Regex Sanitization', 'Transparent Masking (Server-side)', 'Reverse Masking (Client-side with context)', 'Secure Logging Singleton', 'sessionStorage persistence']
test_patterns: ['Red Team PII pattern tests', 'Reverse masking UI tests', 'Currency exclusion tests']
---

# Tech-Spec: Chat-ZIS PII Masking Middleware

**Created:** 2026-01-30

## Overview

### Problem Statement

Data pribadi muzakki (Nomor HP, Nama, Rekening) berisiko terekspos ke model AI pihak ketiga (Gemini) selama proses konsultasi, yang melanggar prinsip privasi dan kepatuhan UU PDP.

### Solution

Implementasi layer keamanan "Transparent Masking" bolak-balik. Sistem otomatis mensensor data sensitif menggunakan placeholder deskriptif sebelum dikirim ke Gemini. Respon dari Gemini yang mengandung placeholder akan ditukar kembali (Reverse Masking) menggunakan data asli yang disimpan aman di `sessionStorage` klien agar pengalaman tetap personal namun data tetap terlindungi.

### Scope

**In Scope:**
- Pembuatan utility `pii-masker.ts` dengan pola Regex untuk: Nomor HP Indonesia, Email, dan Nomor Rekening (10-16 digit).
- Implementasi logika "Context-Aware Masking" (mengecualikan angka yang didahului simbol mata uang seperti Rp atau IDR).
- Implementasi "Keyword Trigger" untuk sensor nama (misal: "nama saya [NAME]").
- Integrasi Masking pada API Route `src/app/api/chat` sebelum payload dikirim ke AI.
- Pembuatan `secure-logger.ts` untuk memfilter PII dari log server VPS.
- Implementasi "Reverse Masking" di sisi klien menggunakan `sessionStorage` dengan enkripsi ringan.
- UI Reminder (Tooltip) debounced saat user mulai mengetik data sensitif.

**Out of Scope:**
- Sensor data di dalam file PDF yang di-upload (Epic 4).
- Integrasi library NLP pihak ketiga.

## Context for Development

### Codebase Patterns

- **Placeholder Descriptive:** Menggunakan format `[USER_PHONE]`, `[USER_NAME]`, `[BANK_ACCOUNT]`.
- **Transparent Masking:** User melihat teks asli mereka di UI, AI hanya melihat placeholder.
- **Session Continuity:** Pemetaan data asli disimpan di `sessionStorage` agar tahan refresh halaman namun hilang saat tab ditutup.
- **Secure Logging:** Seluruh log produksi wajib melalui wrapper `secureLog`.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/middleware.ts` | Untuk integrasi header keamanan tambahan. |
| `src/lib/tenants.ts` | Referensi config lembaga. |
| `architecture.md` | Kebijakan "Zero-Knowledge State". |

### Technical Decisions

- **Reverse Masking:** Dilakukan di level komponen `MessageList` atau `ChatBubble`.
- **Encryption:** Menggunakan `btoa`/`atob` sederhana dikombinasikan dengan session-key acak untuk data di `sessionStorage` guna mencegah pembacaan langsung via console.
- **Double-Pass Regex:** Deteksi rekening bank hanya dilakukan jika angka panjang TIDAK memiliki prefix mata uang.

## Implementation Plan

### Tasks

- [ ] Task 1: Pembuatan Core Masker Utility
  - File: `src/lib/security/pii-masker.ts`
  - Action: Implementasi fungsi `maskPII(text: string)` dengan regex HP, Email, Rekening, dan Nama. Tambahkan logika pengecualian mata uang.
- [ ] Task 2: Implementasi Secure Logger
  - File: `src/lib/security/secure-logger.ts`
  - Action: Buat wrapper `console.log` yang memanggil `maskPII` sebelum mencetak pesan.
- [ ] Task 3: Integrasi API Masking (Server-side)
  - File: `src/app/api/chat/route.ts`
  - Action: Bungkus payload pesan user dengan `maskPII` tepat sebelum dikirim ke Google Generative AI SDK.
- [ ] Task 4: Setup Client-side Mapping (sessionStorage)
  - File: `src/lib/security/session-mapping.ts`
  - Action: Buat utility untuk menyimpan dan mengambil data sensitif dari `sessionStorage` dengan enkripsi ringan (Base64 + random prefix).
- [ ] Task 5: Implementasi Reverse Masking di UI
  - File: `src/components/chat/message-list.tsx`
  - Action: Gunakan utility mapping untuk mengganti placeholder di dalam respon bot kembali menjadi data asli user sebelum di-render.
- [ ] Task 6: UI Privacy Reminder (Debounced)
  - File: `src/components/chat/chat-input.tsx`
  - Action: Tambahkan pengecekan regex saat user mengetik. Tampilkan tooltip "Data Anda aman (disensor)" jika terdeteksi pola sensitif. Gunakan debounce 500ms.
- [ ] Task 7: Unit Testing - Red Team PII
  - File: `src/lib/security/pii-masker.test.ts`
  - Action: Buat tes untuk berbagai format input (nomor HP berjarak, rekening tanpa Rp, dll) dan pastikan sensor bekerja 100%.

### Acceptance Criteria

- [ ] AC 1: Given a message "Nama saya Ditto, HP 0812345", when sent to Gemini, then the AI receives "Nama saya [USER_NAME], HP [USER_PHONE]".
- [ ] AC 2: Given a bot response "Baik [USER_NAME], saya catat", when rendered in the UI, then the user sees "Baik Ditto, saya catat".
- [ ] AC 3: Given an input "Harta saya Rp 10000000", when processed, then the number is NOT masked (Currency exclusion).
- [ ] AC 4: Given a browser refresh, when the chat reloads, then the reverse masking still functions correctly (sessionStorage persistence).
- [ ] AC 5: Given a bank account "1234567890", when processed, then it is masked as "[BANK_ACCOUNT]".

## Additional Context

### Dependencies
- `lodash.debounce` (atau implementasi manual)
- Native Web Storage API

### Testing Strategy
- Fokus pada *Edge Cases* format nomor telepon Indonesia (+62, 62, 08, dll).
- Pastikan tidak ada *Flickering* saat placeholder ditukar kembali di UI.

### Notes
- Keamanan ini bersifat preventif untuk model AI, bukan pengganti keamanan database utama.
- Pastikan session-key untuk enkripsi ringan digenerate baru setiap kali aplikasi di-load (Page Load).