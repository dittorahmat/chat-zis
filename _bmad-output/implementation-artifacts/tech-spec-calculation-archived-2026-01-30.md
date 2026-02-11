---
title: 'Chat-ZIS Safe-Math Calculation'
slug: 'chat-zis-safe-math'
created: '2026-01-30'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'Vercel AI SDK', 'Gemini Tool Calling', 'Big.js', 'TypeScript']
files_to_modify: ['src/app/api/chat/route.ts', 'src/lib/zis/calculator.ts', 'src/lib/zis/constants.ts', 'src/lib/ai/prompts.ts', 'src/lib/zis/calculator.test.ts']
code_patterns: ['Safe-Math Pattern', 'Strategy Pattern for Nisab', 'Slot Filling via Tool Calling', 'Pure Function Business Logic']
test_patterns: ['Unit testing for zakat types', 'Boundary value analysis (Nisab edge cases)']
---

# Tech-Spec: Chat-ZIS Safe-Math Calculation

**Created:** 2026-01-30

## Overview

### Problem Statement

Model AI (Gemini) berisiko tinggi melakukan kesalahan matematis (halusinasi angka) saat menghitung zakat yang melibatkan banyak variabel. Kesalahan 1% saja dapat merusak integritas syariah dan kepercayaan muzakki. Diperlukan sistem "Safe-Math" di mana AI hanya bertugas mengekstrak parameter, sementara kalkulasi dilakukan oleh logika backend yang presisi.

### Solution

Implementasi Gemini Tool Calling `calculate_zakat` yang terhubung ke mesin hitung backend berbasis library `Big.js`. Sistem mendukung kalkulasi Zakat Profesi, Maal, dan Fitrah dengan validasi Nisab yang dinamis (Strategy Pattern) dan penanganan hutang yang sesuai kaidah fikih.

### Scope

**In Scope:**
- Penyiapan `calculate_zakat` Tool di API Route (Vercel AI SDK).
- Pembuatan mesin hitung `src/lib/zis/calculator.ts` (Zakat Profesi, Maal, Fitrah).
- Implementasi Strategy Pattern untuk harga emas/Nisab di `src/lib/zis/constants.ts`.
- Logika Gating: Hutang yang diperhitungkan hanya hutang jatuh tempo bulan ini.
- Respon Cerdas: Tampilkan angka presisi + saran pembulatan ke atas (Ihtiyath).
- Transisi Infaq: Jika belum mencapai Nisab, arahkan user ke opsi Infaq/Shodaqoh secara spiritual.

**Out of Scope:**
- Integrasi Payment Gateway (Story 3.3).
- Perhitungan Zakat Pertanian/Perniagaan kompleks di luar MVP.

## Context for Development

### Codebase Patterns

- **Precision-First:** Semua operasi matematis wajib menggunakan `Big.js`.
- **Slot Filling:** Gemini dipandu untuk menanyakan parameter yang kurang sebelum memanggil tool hitung.
- **Pure Functions:** Logika zakat tidak boleh memiliki *side-effects* (tidak menulis ke DB di tahap ini).

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/lib/zis/normalizer.ts` | Untuk membersihkan angka sebelum masuk ke kalkulator. |
| `src/app/api/chat/route.ts` | Penambahan definisi tool `calculate_zakat`. |
| `src/lib/ai/prompts.ts` | Update sistem instruksi untuk pengisian slot. |

### Technical Decisions

- **Debt Policy:** Pengurangan zakat hanya berlaku untuk hutang mendesak/jatuh tempo (sesuai saran Arsitek).
- **Rounding Logic:** Sistem memberikan dua angka: Nominal murni dan nominal bulat (ribuan ke atas).
- **Infaq Fallback:** Status `isMandatory: false` pada JSON response memicu bot untuk memberikan sapaan Infaq.

## Implementation Plan

### Tasks

- [ ] Task 1: Setup ZIS Constants & Nisab Strategy
  - File: `src/lib/zis/constants.ts`
  - Action: Definisikan harga emas statis dan fungsi `getNisab(type)`. Gunakan Strategy Pattern agar mudah diganti API nantinya.
- [ ] Task 2: Develop Core Calculation Engine
  - File: `src/lib/zis/calculator.ts`
  - Action: Implementasi `calculateProfessionZakat`, `calculateMaalZakat`, dan `calculateFitrahZakat` menggunakan `Big.js`.
- [ ] Task 3: Definisi Gemini Tool `calculate_zakat`
  - File: `src/app/api/chat/route.ts`
  - Action: Tambahkan tool ke `streamText`. Skema mencakup: category, income, debt, savings, goldAmount, totalPersons.
- [ ] Task 4: Implementasi Result Metadata & Formatting
  - File: `src/lib/zis/calculator.ts`
  - Action: Output tool harus menyertakan nominal presisi, nominal pembulatan, status `isMandatory`, dan rincian teks `explanation`.
- [ ] Task 5: System Prompt Update (Slot Filling)
  - File: `src/lib/ai/prompts.ts`
  - Action: Instruksikan Gemini untuk menanyakan detail yang kurang (misal: hutang) sebelum memanggil tool hitung.
- [ ] Task 6: Unit Testing (Suite Kalkulasi)
  - File: `src/lib/zis/calculator.test.ts`
  - Action: Tes skenario: Lolos Nisab, Kurang Nisab (Infaq), Banyak Hutang, Fitrah banyak jiwa.

### Acceptance Criteria

- [ ] AC 1: Given input "Gaji 10jt, hutang 2jt", when calculated, then return 2.5% of (10jt - 2jt) = 200rb precisely.
- [ ] AC 2: Given a user message with missing data (e.g. only salary), when processed, then Gemini asks for debt information instead of calculating.
- [ ] AC 3: Given total assets below Nisab, when tool is called, then `isMandatory` is false and the bot suggests Infaq warmly.
- [ ] AC 4: Given a Fitrah request for 4 people, when calculated, then return 4 x (Harga Beras/Uang) accurately.
- [ ] AC 5: Given any final amount, when displayed, then it shows both the raw precise value and a rounded-up suggestion.

## Additional Context

### Dependencies
- `big.js`
- `ai` (Vercel SDK)

### Notes
- Pastikan angka Nisab Profesi dihitung bulanan (Gaji > Nisab/12).
- Gunakan bahasa yang "menyejukkan" saat memberitahu user bahwa mereka belum wajib zakat.
