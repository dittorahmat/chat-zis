---
title: 'Chat-ZIS Safe-Math Calculation'
slug: 'chat-zis-safe-math'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Vercel AI SDK', 'Gemini Tool Calling', 'Big.js', 'TypeScript']
files_to_modify: ['src/app/api/chat/route.ts', 'src/lib/zis/calculator.ts', 'src/lib/zis/constants.ts', 'src/lib/ai/prompts.ts', 'src/lib/zis/calculator.test.ts']
code_patterns: ['Safe-Math Pattern', 'Regional Nisab Strategy', 'Slot Filling via Tool Calling', 'Ihtiyath Rounding Logic', 'Action-oriented Metadata (nextStep)']
test_patterns: ['Multi-asset calculation tests', 'Boundary value analysis (Nisab edge cases)', 'Decimal precision tests']
---

# Tech-Spec: Chat-ZIS Safe-Math Calculation

**Created:** 2026-01-30

## Overview

### Problem Statement

Model AI (Gemini) berisiko tinggi melakukan kesalahan matematis (halusinasi angka) saat menghitung zakat yang melibatkan banyak variabel. Kesalahan kecil saja dapat merusak integritas syariah dan kepercayaan muzakki. Diperlukan sistem "Safe-Math" di mana AI hanya bertugas mengekstrak parameter, sementara kalkulasi dilakukan oleh logika backend yang presisi dan transparan.

### Solution

Implementasi Gemini Tool Calling `calculate_zakat` yang terhubung ke mesin hitung backend berbasis library `Big.js`. Sistem mendukung kalkulasi Zakat Profesi, Maal, dan Fitrah dengan validasi Nisab regional, penanganan hutang jatuh tempo, dan pembulatan etis (Ihtiyath). Output mencakup metadata `nextStep` untuk memicu alur pembayaran atau infaq secara otomatis di UI.

### Scope

**In Scope:**
- Penyiapan `calculate_zakat` Tool di API Route (Dukungan multi-parameter).
- Pembuatan mesin hitung `src/lib/zis/calculator.ts` menggunakan `Big.js`.
- Implementasi Strategy Pattern untuk Nisab berbasis `location` di `src/lib/zis/constants.ts`.
- Logika Gating: Memastikan AI melakukan *Slot Filling* untuk data hutang/pendapatan.
- Pembulatan Ihtiyath: Nominal presisi + pembulatan ke atas ke ribuan terdekat.
- Metadata `nextStep`: Pemicu UI untuk 'payment-intent' atau 'infaq-invitation'.
- Transparansi: Penjelasan hitungan (Gaji - Hutang = Dasar Zakat) dalam format teks.

**Out of Scope:**
- Integrasi Payment Gateway (Epic 3 Story 3.3).

## Context for Development

### Codebase Patterns

- **Precision-First:** Semua operasi perkalian (2.5%) dan pembagian wajib menggunakan `Big.js`.
- **Stateless Calculation:** Kalkulator hanya menerima input dan mengembalikan hasil (Pure Function).
- **Regional Awareness:** Mendukung harga beras/emas berbeda per lokasi (default ke harga nasional).

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/lib/zis/normalizer.ts` | Membersihkan angka slang sebelum masuk ke kalkulator. |
| `src/app/api/chat/route.ts` | Integrasi `tools` pada `streamText`. |
| `src/lib/ai/prompts.ts` | Instruksi pengisian slot (Slot Filling). |

### Technical Decisions

- **Debt Handling:** Hanya hutang jatuh tempo bulan ini yang dapat mengurangi dasar zakat profesi.
- **Rounding Logic:** `roundToThousands(val)` selalu melakukan `Big.roundUp` demi kehati-hatian (Ihtiyath).
- **NextStep Trigger:** Status `isMandatory` dan `nextStep` dikirim via `experimental_StreamData`.

## Implementation Plan

### Tasks

- [ ] Task 1: Setup ZIS Constants & Regional Strategy
  - File: `src/lib/zis/constants.ts`
  - Action: Definisikan `GOLD_PRICE`, `RICE_PRICE`, dan fungsi `getNisab(category, location)`.
- [ ] Task 2: Develop Core Calculation Engine (Pure Logic)
  - File: `src/lib/zis/calculator.ts`
  - Action: Implementasi fungsi hitung 2.5% dan Fitrah. Tambahkan utility `roundToThousands`.
- [ ] Task 3: Implementasi Transparansi & Metadata Builder
  - File: `src/lib/zis/calculator.ts`
  - Action: Buat fungsi `formatZakatResponse` yang menghasilkan objek: `rawAmount`, `roundedAmount`, `explanation`, `isMandatory`, `nextStep`.
- [ ] Task 4: Integrasi Tool `calculate_zakat` di API Route
  - File: `src/app/api/chat/route.ts`
  - Action: Daftarkan tool di `streamText`. Pastikan parameter lokasi diteruskan ke kalkulator.
- [ ] Task 5: System Prompt Update (Slot Filling Strategy)
  - File: `src/lib/ai/prompts.ts`
  - Action: Pertajam instruksi agar bot tidak 'nembak' angka dan selalu menanyakan variabel yang belum lengkap.
- [ ] Task 6: Unit Testing - Comprehensive Scenarios
  - File: `src/lib/zis/calculator.test.ts`
  - Action: Tes skenario: Gaji tepat di Nisab, Gaji < Nisab (Infaq), Banyak Hutang (Zakat 0), Fitrah 5 orang.

### Acceptance Criteria

- [ ] AC 1: Given input "Gaji 10jt, hutang 2jt", when tool is called, then return precisely 200.000 and "Dua Ratus Ribu Rupiah".
- [ ] AC 2: Given total assets < Nisab, when tool is called, then return `isMandatory: false` and `nextStep: 'infaq-invitation'`.
- [ ] AC 3: Given nominal 123.456, when rounded, then return 124.000 (Ihtiyath ceiling rounding).
- [ ] AC 4: Given a user prompt without debt info, when processed, then Gemini asks "Apakah Bapak memiliki hutang jatuh tempo?" before calculating.
- [ ] AC 5: Given Fitrah for 3 people, when rice price is 15k, then return precisely 45.000.

## Additional Context

### Dependencies
- `big.js`
- `ai` (Vercel SDK)

### Notes
- Gunakan bahasa yang hangat: "Masya Allah, harta Bapak sudah mencapai nishab..."
- Ihtiyath rounding sangat disukai oleh lembaga resmi karena sifatnya yang berhati-hati.
