---
title: 'Chat-ZIS Transaction Receipt & Zakat Statement'
slug: 'chat-zis-transaction-receipt'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Shadcn UI', 'html-to-image', 'Drizzle ORM', 'Tailwind CSS']
files_to_modify: ['src/app/api/transaction/create/route.ts', 'src/db/schema.ts', 'src/components/zis/transaction-receipt.tsx', 'src/components/chat/chat-window.tsx']
code_patterns: ['Server Action for Data Tracking', 'Client-side Image Generation', 'Pseudonymized Reporting', 'Action-oriented UI (Copy/Pay)']
test_patterns: ['Receipt visual regression tests', 'Transaction ID uniqueness tests']
---

# Tech-Spec: Chat-ZIS Transaction Receipt & Zakat Statement

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki butuh ringkasan yang jelas, formal, dan "layak simpan" dari hasil kalkulasi zakat mereka. Teks chat biasa tidak memiliki bobot spiritual dan administratif yang cukup untuk sebuah transaksi ibadah.

### Solution

Implementasi komponen `TransactionReceipt` yang menampilkan rincian: Dasar Zakat, Nominal, Niat (Akad), dan tombol Bayar. Kuitansi ini memiliki motif islami, bisa diunduh sebagai gambar, dan secara otomatis mencatat data transaksi (pseudonymized) ke database untuk tracking drop-off.

### Scope

**In Scope:**
- Pembuatan API Route `src/app/api/transaction/create` untuk generate Transaction ID (`ZIS-YYYY-XXXX`).
- Komponen `TransactionReceipt` dengan background motif geometris dan logo lembaga.
- Fitur **Download Image** menggunakan `html-to-image`.
- Integrasi tombol "Salin Rekening" dan "Bayar Sekarang" (Placeholder link).
- Penambahan tabel `transactions` di database dengan status `pending` (tracking drop-off).
- Teks Niat Zakat/Infaq dinamis (Arab + Latin + Arti).

**Out of Scope:**
- Integrasi Payment Gateway sungguhan (Midtrans/Xendit) - Story 3.3.
- Pengiriman email notifikasi otomatis.

## Context for Development

### Codebase Patterns

- **Privacy-First Reporting:** Menyimpan data transaksi tanpa PII (Nama/HP disensor atau di-hash jika diperlukan).
- **Visual Consistency:** Menggunakan font `serif` untuk teks Niat agar terasa seperti kitab klasik.
- **Optimistic UI:** ID Transaksi digenerate di server dan dikirim ke klien segera setelah kuitansi di-render.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/db/schema.ts` | Penambahan tabel `transactions`. |
| `src/components/providers/tenant-provider.tsx` | Mengambil logo dan warna lembaga untuk kuitansi. |
| `src/lib/zis/calculator.ts` | Sumber data angka yang akan ditampilkan. |

### Technical Decisions

- **html-to-image:** Dipilih karena ringan dan berjalan sepenuhnya di browser (tidak membebani server dengan PDF generation).
- **Pending Status:** Setiap kuitansi yang muncul dianggap sebagai "Intent", memungkinkan lembaga mengukur konversi rate.
- **Copy-to-Clipboard:** Fitur UX krusial untuk transfer manual.

## Implementation Plan

### Tasks

- [ ] Task 1: Update Database Schema (Transactions Table)
  - File: `src/db/schema.ts`
  - Action: Buat tabel `transactions` dengan kolom: id (custom format), tenantId, amount, category, status (pending/paid), createdAt.
- [ ] Task 2: Create Transaction API
  - File: `src/app/api/transaction/create/route.ts`
  - Action: Endpoint POST untuk membuat record baru dan mengembalikan ID unik.
- [ ] Task 3: Develop TransactionReceipt Component
  - File: `src/components/zis/transaction-receipt.tsx`
  - Action: UI Kuitansi dengan motif islami, rincian angka, dan bagian Niat (Accordion/Toggle).
- [ ] Task 4: Implement "Save as Image" Logic
  - File: `src/components/zis/transaction-receipt.tsx`
  - Action: Gunakan `toPng` dari `html-to-image` untuk mengunduh div kuitansi.
- [ ] Task 5: Integrasi ChatWindow Trigger
  - File: `src/components/chat/chat-window.tsx`
  - Action: Tampilkan kuitansi jika metadata `nextStep` dari kalkulator bernilai 'payment-intent'.
- [ ] Task 6: Testing & Styling
  - Action: Pastikan kuitansi terlihat bagus di mobile (320px) dan tidak pecah saat di-download.

### Acceptance Criteria

- [ ] AC 1: Given a calculation result, when the receipt loads, then a unique Transaction ID (e.g. BAZ-2026-X) is displayed.
- [ ] AC 2: Given the "Unduh Kuitansi" button, when clicked, then a PNG file is downloaded to the user's device.
- [ ] AC 3: Given the receipt is viewed, when checking the database, then a new row in `transactions` table exists with status 'pending'.
- [ ] AC 4: Given the receipt UI, when expanding "Niat Zakat", then the Arabic text and translation are legible.
- [ ] AC 5: Given the "Salin Rekening" button, when clicked, then the institution's bank number is copied to clipboard with a toast notification.

## Additional Context

### Dependencies
- `html-to-image`
- `lucide-react` (Icons: Download, Copy, ExternalLink)

### Notes
- Pastikan motif geometris menggunakan `opacity-5` agar tidak mengganggu keterbacaan teks.
- Gunakan `toast` dari Shadcn untuk feedback "Berhasil Disalin".
