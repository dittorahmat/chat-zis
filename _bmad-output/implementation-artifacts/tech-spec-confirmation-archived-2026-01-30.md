---
title: 'Chat-ZIS Confirmation Loop & Card UI'
slug: 'chat-zis-confirmation-loop'
created: '2026-01-30'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'Vercel AI SDK', 'Gemini Tool Calling', 'Big.js', 'Tailwind CSS', 'Framer Motion']
files_to_modify: ['src/app/api/chat/route.ts', 'src/components/chat/chat-window.tsx', 'src/components/zis/confirmation-card.tsx', 'src/lib/zis/terbilang.ts']
code_patterns: ['Gemini Tool Calling (extract_parameters)', 'Server-to-Client Metadata Stream', 'Pure Function for Terbilang', 'Safe-Math normalization before display', 'Conditional Input Gating']
test_patterns: ['Tool output validation', 'Terbilang precision tests', 'Gating UI tests']
---

# Tech-Spec: Chat-ZIS Confirmation Loop & Card UI

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki butuh verifikasi angka yang diekstrak AI (termasuk slang) sebelum angka tersebut benar-benar dipakai untuk kalkulasi zakat. Ketergantungan pada interpretasi teks murni dari AI berisiko menyebabkan kesalahan fatal pada nominal zakat karena potensi halusinasi model.

### Solution

Implementasi alur konfirmasi menggunakan **Gemini Tool Calling**. Gemini bertugas sebagai "Data Extractor" yang memicu fungsi `extract_parameters`. Sistem kemudian menampilkan `ConfirmationCard` di UI yang berisi nominal Rupiah terformat dan teks "Terbilang" (menggunakan utility khusus) untuk verifikasi muzakki.

### Scope

**In Scope:**
- Penyiapan Gemini Tool Calling `extract_parameters` di sisi server (Dukungan untuk Rupiah dan Gram).
- Pembuatan utility `src/lib/zis/terbilang.ts` untuk konversi angka ke teks bahasa Indonesia (Rupiah & Gram).
- Pembuatan komponen UI `src/components/zis/confirmation-card.tsx` dengan desain "Warm Emerald" gradasi.
- Integrasi metadata stream (Vercel AI SDK) untuk memicu kartu di UI.
- Logika Gating: Mengunci input chat saat kartu aktif, dengan tombol [Ya, Benar] dan [Ubah/Batal].

**Out of Scope:**
- Logika kalkulasi zakat final (Epic 3).
- Persistensi permanen data ke DB.

## Context for Development

### Codebase Patterns

- **Separation of Concerns:** Komponen bisnis ZIS diletakkan di `src/components/zis`.
- **Tool-Driven UI:** UI merespon data JSON dari stream AI (`experimental_StreamData`).
- **Precision First:** Menggunakan `Big.js` dan `normalizeSlang` untuk pemrosesan angka.
- **Resilient UI:** Input gating dengan tombol pembatalan eksplisit untuk menghindari perasaan "terjebak".

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/lib/zis/normalizer.ts` | Normalisasi input slang sebelum ditampilkan. |
| `src/app/api/chat/route.ts` | Integrasi `tools` pada `streamText`. |
| `src/components/chat/chat-window.tsx` | Entry point pemunculan kartu via `data` stream. |

### Technical Decisions

- **Metadata Handling:** Menggunakan `experimental_StreamData` untuk mengirim parameter `amount`, `unit`, dan `type` ke UI.
- **Unit Support:** Tool mendukung `currency: IDR` dan `unit: gram` (untuk zakat emas).
- **Staggered Entry:** Menggunakan `framer-motion` untuk animasi kemunculan kartu agar selaras dengan ritme chat.

## Implementation Plan

### Tasks

- [ ] Task 1: Pembuatan Utility Terbilang (src/lib/zis/terbilang.ts)
  - Action: Implementasi fungsi `toTerbilang(amount: string, unit: 'rupiah' | 'gram')`. Gunakan `Big.js` untuk parsing angka. Pastikan menangani angka nol dan desimal sederhana.
- [ ] Task 2: Definisi Gemini Tool di API Route
  - File: `src/app/api/chat/route.ts`
  - Action: Tambahkan objek `tools` ke dalam `streamText`. Definisikan `extract_parameters` dengan skema Zod (amount, type, unit). Gunakan `maskPII` pada output jika perlu.
- [ ] Task 3: Develop ConfirmationCard Component
  - File: `src/components/zis/confirmation-card.tsx`
  - Action: Bangun UI kartu dengan Shadcn (Card). Tampilkan nominal terformat (`intl.NumberFormat`) dan teks Terbilang. Tambahkan tombol aksi [Ya, Benar] dan [Ubah Angka].
- [ ] Task 4: Integrasi Metadata Stream di ChatWindow
  - File: `src/components/chat/chat-window.tsx`
  - Action: Tangkap data dari `useChat` hook. Jika metadata `extract_parameters` ditemukan, tampilkan `ConfirmationCard`. Tambahkan state `isLocked` untuk input chat.
- [ ] Task 5: Logika Callback Konfirmasi
  - File: `src/components/chat/chat-window.tsx`
  - Action: Saat [Ya] diklik, kirim pesan sistem internal ke Gemini (misal: "Angka dikonfirmasi") dan buka kunci input. Jika [Ubah] diklik, bot merespon "Silakan beritahu saya angka yang benar".
- [ ] Task 6: Unit Testing (terbilang.test.ts)
  - Action: Tes variasi angka: 1.000, 1.500.000, 1.000.000.000.000, 0.5 (gram).

### Acceptance Criteria

- [ ] AC 1: Given input "Gaji saya 10jt", when processed, then a `ConfirmationCard` appears showing "Rp 10.000.000" and "Sepuluh Juta Rupiah".
- [ ] AC 2: Given input "Emas saya 50gr", when processed, then the card displays "50 Gram" and "Lima Puluh Gram Emas".
- [ ] AC 3: Given the card is visible, when checking the chat input, then it is disabled to ensure user focus.
- [ ] AC 4: Given the user clicks [Ubah Angka], when inputting a new value, then the old card is dismissed and a new verification cycle can start.
- [ ] AC 5: Given a large number (>1 Trillion), when displayed, then the Terbilang text remains accurate without rounding errors.

## Additional Context

### Dependencies
- `big.js`
- `framer-motion`
- `lucide-react`

### Notes
- Pastikan Gemini diprompt (di `prompts.ts`) untuk selalu menggunakan tool ini saat mendeteksi nominal penting.
- Gunakan `emerald-50` sebagai background kartu untuk visual yang menyejukkan.