---
title: 'Chat-ZIS Intelligent Numeral Normalization'
slug: 'chat-zis-numeral-normalization'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['TypeScript', 'Vitest', 'Regex', 'Big.js']
files_to_modify: ['src/lib/zis/normalizer.ts', 'src/lib/zis/normalizer.test.ts', 'package.json']
code_patterns: ['Numeral Expansion with Big.js', 'Context-aware Separator Handling', 'Negative Number Guard', 'Whitespace Resilience']
test_patterns: ['Exhaustive slang variations', 'Mixed separator testing', 'Extreme value boundary tests']
---

# Tech-Spec: Chat-ZIS Intelligent Numeral Normalization

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki di Indonesia sering menggunakan bahasa slang (misal: "1.5jt", "500rb", "10k"). Model AI (Gemini) berisiko tinggi melakukan halusinasi atau estimasi tidak presisi saat menghitung angka informal ini. Diperlukan sistem normalisasi yang mampu mengubah input tersebut menjadi angka murni (string numerik) yang presisi secara matematis.

### Solution

Implementasi utility `normalizer.ts` menggunakan Regex canggih dan library `big.js`. Sistem akan menangani konversi satuan slang (jt, juta, rb, ribu, k), membersihkan pemisah ribuan/desimal Indonesia, dan memvalidasi batas angka maksimal (999 Triliun) untuk menjamin integritas data.

### Scope

**In Scope:**
- Konversi satuan slang: `jt`/`juta` (10^6), `rb`/`ribu` (10^3), `k` (10^3).
- Pembersihan simbol mata uang (Rp, IDR), spasi liar, dan karakter non-numerik.
- Penanganan angka desimal campuran ("1.000,5jt" -> "1000500000").
- Penggunaan **Big.js** untuk perkalian presisi tinggi (anti floating-point error).
- Guard terhadap angka negatif dan angka fantastis (> 999 Triliun).
- Pipa pengujian Vitest dengan 50+ variasi input ekstrem.

**Out of Scope:**
- Deteksi angka dalam bentuk teks murni ("sepuluh juta").

## Context for Development

### Codebase Patterns

- **Precision-First:** Perkalian nominal wajib menggunakan `Big.js`, bukan operator `*` bawaan JS.
- **String Handling:** Output akhir adalah `string` numerik (misal: "1500000") untuk konsistensi di level API.
- **Typo Resilience:** Menggunakan regex pembersihan untuk menangani titik ganda atau spasi berlebih.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/lib/zis/normalizer.ts` | Target implementasi logika utama. |
| `src/lib/security/pii-masker.ts` | Referensi penggunaan regex global. |

### Technical Decisions

- **Decimal Logic:** Jika ditemukan titik dan koma, titik dianggap separator ribuan (dihapus) dan koma dianggap desimal (diubah jadi titik).
- **Big.js Integration:** Digunakan di level normalizer untuk menjamin angka seperti `0.0005jt` tetap akurat.
- **Strict Return:** Jika input tidak mengandung angka valid, kembalikan `null`.

## Implementation Plan

### Tasks

- [ ] Task 1: Instalasi Big.js
  - Action: `npm install big.js` and `@types/big.js`.
- [ ] Task 2: Pembuatan Utility Struktur & Regex Mapping
  - File: `src/lib/zis/normalizer.ts`
  - Action: Implementasi konstanta `MULTIPLIERS` (jt: 1000000, etc). Buat regex deteksi angka dan satuannya secara terpisah.
- [ ] Task 3: Logika Pembersihan & Sanitasi (Separator)
  - File: `src/lib/zis/normalizer.ts`
  - Action: Buat pipa pembersihan: Buang simbol -> Buang titik ribuan -> Ubah koma ke titik desimal -> Trim spasi.
- [ ] Task 4: Logika Ekspansi (Multiplication with Big.js)
  - File: `src/lib/zis/normalizer.ts`
  - Action: Ekstrak angka murni dan satuan. Jika satuan ditemukan, kalikan angka menggunakan `Big.js`.
- [ ] Task 5: Validasi Range & Keamanan (Negative/Fantastis)
  - File: `src/lib/zis/normalizer.ts`
  - Action: Tambahkan pengecekan `value < 0` atau `value > 999 Triliun`. Kembalikan `null` jika melanggar.
- [ ] Task 6: Suite Pengujian Komprehensif (Vitest)
  - File: `src/lib/zis/normalizer.test.ts`
  - Action: Implementasi `describe.each` untuk menguji: "1.5jt", "1,5juta", "1.000,50k", "0.5jt", "-1jt", "999.999.999rb".

### Acceptance Criteria

- [ ] AC 1: Given input "1.5jt", when normalized, then return "1500000" exactly.
- [ ] AC 2: Given input "Rp 1.000.500,50", when normalized, then return "1000500.5" (Correct decimal conversion).
- [ ] AC 3: Given input "100 k" (with space), when normalized, then return "100000".
- [ ] AC 4: Given input "-500rb", when normalized, then return `null` (Negative guard).
- [ ] AC 5: Given input extremely small "0.0001jt", when normalized, then return "100" (Big.js precision).
- [ ] AC 6: Given input larger than 999 Trillion, when normalized, then return `null` (Overflow guard).

## Additional Context

### Dependencies
- `big.js`
- `vitest`

### Notes
- Kecepatan normalisasi harus < 10ms karena akan dipanggil berulang kali di setiap giliran chat.
- Pastikan Regex menangani kasus tanpa angka sebelum satuan (misal: ".5jt").
