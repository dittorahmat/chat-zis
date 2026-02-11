---
title: 'Chat-ZIS Confirmation Loop & Card UI'
slug: 'chat-zis-confirmation-loop'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Vercel AI SDK', 'Gemini Tool Calling', 'Big.js', 'Tailwind CSS', 'Framer Motion', 'Zod']
files_to_modify: ['src/app/api/chat/route.ts', 'src/components/chat/chat-window.tsx', 'src/components/zis/confirmation-card.tsx', 'src/lib/zis/terbilang.ts', 'src/lib/ai/prompts.ts']
code_patterns: ['Gemini Tool Calling (extract_parameters)', 'Server-to-Client Metadata Stream', 'Pure Function for Terbilang', 'Safe-Math normalization before display', 'Conditional Input Gating', 'Tabular Numbers for Precision']
test_patterns: ['Tool output validation', 'Terbilang precision tests', 'Contextual extraction tests']
---

# Tech-Spec: Chat-ZIS Confirmation Loop & Card UI

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki butuh verifikasi angka yang diekstrak AI (termasuk slang) sebelum angka tersebut benar-benar dipakai untuk kalkulasi zakat. Ketergantungan pada interpretasi teks murni dari AI berisiko menyebabkan kesalahan fatal pada nominal zakat karena potensi halusinasi model.

### Solution

Implementasi alur konfirmasi menggunakan **Gemini Tool Calling**. Gemini bertugas sebagai "Data Extractor" yang memicu fungsi `extract_parameters` dengan konteks deskriptif. Sistem kemudian menampilkan `ConfirmationCard` di UI yang berisi nominal terformat (Rupiah/Gram), teks "Terbilang" yang presisi, dan konteks asal angka tersebut untuk verifikasi muzakki.

### Scope

**In Scope:**
- Penyiapan Gemini Tool Calling `extract_parameters` dengan skema Zod (amount, type, unit, description).
- Pembuatan utility `src/lib/zis/terbilang.ts` untuk konversi angka ke teks bahasa Indonesia (Rupiah & Gram).
- Pembuatan komponen UI `src/components/zis/confirmation-card.tsx` dengan `font-mono tabular-nums`.
- Integrasi metadata stream (Vercel AI SDK) untuk memicu kartu dan mengunci input chat (Gating).
- Animasi transisi `Success Glow` hijau Emerald saat konfirmasi berhasil.

**Out of Scope:**
- Logika kalkulasi zakat final (Epic 3).

## Context for Development

### Codebase Patterns

- **Metadata-Driven UI:** UI aktif merespon data JSON dari stream AI melalui `experimental_StreamData`.
- **Precision Visuals:** Menggunakan `font-mono tabular-nums` agar angka nol sejajar vertikal dan mudah dibaca (Ibu Aminah).
- **Contextual Awareness:** Tool mengembalikan `description` untuk menjelaskan dari mana angka tersebut diambil (misal: "Gaji Bulanan").

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/lib/zis/normalizer.ts` | Normalisasi input slang sebelum ditampilkan. |
| `src/app/api/chat/route.ts` | Integrasi `tools` pada `streamText`. |
| `src/components/chat/chat-window.tsx` | Entry point pemunculan kartu via `data` stream. |

### Technical Decisions

- **Zod Validation:** Skema tool divalidasi ketat untuk mencegah data korup di UI.
- **Async Terbilang:** Utility `toTerbilang` dipanggil di sisi server (atau client) untuk menjaga respon chat tetap ringan.
- **Isolation:** Status konfirmasi angka disimpan sementara di state UI sebelum dikirim sebagai konfirmasi balik ke AI.

## Implementation Plan

### Tasks

- [ ] Task 1: Utility Terbilang (src/lib/zis/terbilang.ts)
  - Action: Implementasi fungsi `toTerbilang` untuk Rupiah dan Gram. Gunakan `Big.js` untuk parsing. Pastikan menangani angka nol dan desimal (sen).
- [ ] Task 2: Definisi Gemini Tool di API Route
  - File: `src/app/api/chat/route.ts`
  - Action: Tambahkan `tools` ke `streamText`. Definisikan `extract_parameters` dengan field: `amount` (string), `type` (misal: 'emas'), `unit` (rupiah/gram), dan `description` (konteks).
- [ ] Task 3: Develop ConfirmationCard Component
  - File: `src/components/zis/confirmation-card.tsx`
  - Action: Bangun UI kartu dengan Shadcn. Tampilkan nominal terformat (`intl.NumberFormat`) menggunakan `tabular-nums`. Tambahkan `description` teks kecil.
- [ ] Task 4: Integrasi Metadata & Input Gating
  - File: `src/components/chat/chat-window.tsx`
  - Action: Tangkap metadata `extract_parameters`. Tampilkan kartu dengan animasi `framer-motion`. Set state `isLocked: true` pada input chat.
- [ ] Task 5: Success Flow & UI Feedbacks
  - File: `src/components/zis/confirmation-card.tsx`
  - Action: Implementasi tombol [Ya, Benar] yang memicu `Success Glow` dan membuka kunci input. Kirim konfirmasi balik ke sistem chat.
- [ ] Task 6: System Prompt Update
  - File: `src/lib/ai/prompts.ts`
  - Action: Perbarui instruksi agar Gemini selalu memanggil tool `extract_parameters` saat mendeteksi nominal angka baru.

### Acceptance Criteria

- [ ] AC 1: Given input "Gaji 10jt", when processed, then a `ConfirmationCard` shows "Rp 10.000.000" (Tabular) and "Sepuluh Juta Rupiah" with context "Gaji".
- [ ] AC 2: Given input "Emas 50gr", when processed, then card shows "50 Gram" and "Lima Puluh Gram Emas".
- [ ] AC 3: Given the card is visible, when checking input chat, then it is disabled and opacity is lowered.
- [ ] AC 4: Given the [Ya, Benar] button is clicked, then a green glow appears and the modal/card dismisses smoothly.
- [ ] AC 5: Given extreme decimals (e.g. 0.5 gr), when displayed, then Terbilang text correctly says "Nol Koma Lima Gram".

## Additional Context

### Dependencies
- `big.js`
- `framer-motion`
- `zod`

### Notes
- Pastikan warna `emerald-50` digunakan sebagai background kartu sesuai identitas "Warm Emerald".
- Tool calling membantu mencegah model mencoba menghitung zakat sendiri sebelum waktunya.
