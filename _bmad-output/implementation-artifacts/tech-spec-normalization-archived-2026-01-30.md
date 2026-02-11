---
title: 'Chat-ZIS Intelligent Numeral Normalization'
slug: 'chat-zis-numeral-normalization'
created: '2026-01-30'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['TypeScript', 'Vitest', 'Regex']
files_to_modify: ['src/lib/zis/normalizer.ts', 'src/lib/zis/normalizer.test.ts']
code_patterns: ['Numeral Expansion Logic', 'Decimal Separator Handling', 'Indonesian Slang Mapping', 'Case Insensitive Regex']
test_patterns: ['Exhaustive slang variation testing', 'Context-aware nominal parsing']
---

# Tech-Spec: Chat-ZIS Intelligent Numeral Normalization

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki di Indonesia sering menggunakan bahasa slang saat menyebutkan angka harta (misal: "1.5jt", "500rb", "10k"). Model AI (Gemini) seringkali melakukan kesalahan estimasi atau halusinasi saat mencoba menghitung angka-angka informal ini secara langsung. Diperlukan sistem normalisasi yang mampu mengubah input tersebut menjadi angka murni yang presisi secara matematis.

### Solution

Implementasi utility `normalizer.ts` berbasis Regex yang pinter (case-insensitive) untuk mengekspansi satuan slang (jt, juta, rb, ribu, k) dan menanganai ambiguitas format angka Indonesia (titik ribuan, koma desimal).

### Scope

**In Scope:**
- Konversi satuan slang: `jt`/`juta` (10^6), `rb`/`ribu` (10^3), `k` (10^3).
- Pembersihan karakter non-numerik (Rp, IDR, spasi, simbol mata uang).
- Penanganan angka desimal campuran ("1,5jt" -> "1500000").
- Normalisasi pemisah: Koma desimal diubah menjadi titik sistem.
- Sanitasi input: Menangani titik ganda atau tanda baca berlebih.
- Batasan angka: Maksimal 999 Triliun untuk menjaga presisi integritas sistem.
- Pipa pengujian Vitest dengan 50+ variasi input.

**Out of Scope:**
- Kalkulasi zakat (Epic 3).
- Deteksi angka dalam bentuk teks murni ("sepuluh juta").

## Context for Development

### Codebase Patterns

- **String Output:** Selalu mengembalikan format `string` numerik untuk mencegah *floating point error* bawaan JavaScript sebelum diproses `big.js`.
- **Case Insensitivity:** Mendukung penulisan slang huruf besar maupun kecil (JT, Jt, jt).
- **Optional Spacing:** Mendukung spasi antara angka dan satuan (misal: "1.5 jt" vs "1.5jt").

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/lib/zis/normalizer.ts` | Target implementasi logika utama. |
| `src/lib/utils.test.ts` | Contoh pola penulisan tes Vitest. |

### Technical Decisions

- **Regex Flag:** Menggunakan flag `gi` untuk pencarian global dan tidak peka huruf.
- **Decimal Priority:** Jika ditemukan koma dan titik dalam satu string, asumsikan koma adalah desimal (standar Indonesia) dan titik adalah pemisah ribuan yang harus dibuang.
- **Fail-safe:** Jika input tidak valid atau melebihi batas triliunan, kembalikan `null`.

## Implementation Plan

### Tasks

- [ ] Task 1: Pembuatan Struktur Utility Normalizer
  - File: `src/lib/zis/normalizer.ts`
  - Action: Definisikan fungsi `normalizeSlang(input: string): string | null`.
- [ ] Task 2: Implementasi Regex Slang Mapping
  - File: `src/lib/zis/normalizer.ts`
  - Action: Buat pola regex untuk mendeteksi satuan `jt`, `rb`, dan `k`. Implementasi logika pengali (multiplier).
- [ ] Task 3: Pembersihan Karakter & Separator
  - File: `src/lib/zis/normalizer.ts`
  - Action: Implementasi logika untuk membuang simbol mata uang, spasi, dan mengubah koma menjadi titik sistem.
- [ ] Task 4: Logika Ekspansi Angka (Safe Math)
  - File: `src/lib/zis/normalizer.ts`
  - Action: Gunakan perkalian string untuk menghasilkan angka final (misal: 1.5 * 1.000.000 = 1500000).
- [ ] Task 5: Validasi Batas Maksimal (Triliun)
  - File: `src/lib/zis/normalizer.ts`
  - Action: Tambahkan pengecekan jika hasil akhir > 999.000.000.000.000, kembalikan `null`.
- [ ] Task 6: Suite Pengujian Vitest yang Komprehensif
  - File: `src/lib/zis/normalizer.test.ts`
  - Action: Buat minimal 20 test case mencakup: "1.5jt", "1,5jt", "1500k", "1 jt 500", ".5jt", "Rp 1.000.000", "999jt".

### Acceptance Criteria

- [ ] AC 1: Given input "1.5jt", when normalized, then return "1500000".
- [ ] AC 2: Given input "Rp 1.500.000,00", when normalized, then return "1500000".
- [ ] AC 3: Given input "100k", when normalized, then return "100000".
- [ ] AC 4: Given input "999 Triliun", when normalized, then return "999000000000000".
- [ ] AC 5: Given input extremely large (>999T), when normalized, then return `null` to prevent overflow.
- [ ] AC 6: Given messy input like "1,,5  jt", when normalized, then return "1500000" (typo resilience).

## Additional Context

### Dependencies
- Native TypeScript
- Vitest

### Testing Strategy
- Gunakan `describe.each` di Vitest untuk menguji puluhan kombinasi slang secara efisien.

### Notes
- Normalizer ini adalah "pintu gerbang" data angka. Jika ini salah, seluruh laporan zakat akan salah. Pastikan unit test mencakup angka nol yang banyak.