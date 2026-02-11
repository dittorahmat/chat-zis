---
title: 'Chat-ZIS Payment Selection & Bank Info'
slug: 'chat-zis-payment-selection'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Shadcn UI', 'React Context', 'Tailwind CSS']
files_to_modify: ['src/components/zis/payment-method-card.tsx', 'src/components/zis/transaction-receipt.tsx', 'src/db/schema.ts', 'src/lib/utils.ts']
code_patterns: ['Context-Aware Data Fetching', 'Copy-to-Clipboard Utility', 'WhatsApp Link Generator', 'Drawer/Modal for Payment']
test_patterns: ['Bank data parsing tests', 'WhatsApp link formatting tests']
---

# Tech-Spec: Chat-ZIS Payment Selection & Bank Info

**Created:** 2026-01-30

## Overview

### Problem Statement

Setelah melihat kuitansi, muzakki sering kebingungan *ke mana* harus mentransfer dana. Informasi rekening yang tidak terstruktur menyulitkan proses copy-paste dan meningkatkan risiko salah transfer.

### Solution

Implementasi komponen `PaymentMethodCard` yang muncul dalam Drawer/Sheet setelah tombol "Bayar Sekarang" diklik. Komponen ini menampilkan daftar rekening bank (dari JSON tenant), QRIS statis, dan tombol konfirmasi WhatsApp otomatis yang sudah berisi detail transaksi.

### Scope

**In Scope:**
- Update skema `tenants` untuk memastikan kolom `bankAccountInfo` mendukung struktur JSON Array.
- Pembuatan komponen `PaymentMethodCard` dengan Tabs (Transfer Bank / QRIS).
- Fitur "Salin Nomor Rekening" dengan toast notifikasi.
- Generator Link WhatsApp otomatis: `https://wa.me/[PHONE]?text=...`
- Integrasi Drawer/Sheet pada `TransactionReceipt`.

**Out of Scope:**
- Integrasi Payment Gateway API (Midtrans).
- Verifikasi pembayaran otomatis (Callback).

## Context for Development

### Codebase Patterns

- **JSON Data Structure:** Bank info disimpan sebagai `[{ bankName, accountNumber, holderName, category }]`.
- **Client-Side Logic:** Generator link WA dan copy-to-clipboard berjalan sepenuhnya di browser.
- **Visual Hierarchy:** Logo bank -> Nomor Rekening (Besar) -> Tombol Salin.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/components/zis/transaction-receipt.tsx` | Entry point tombol "Bayar Sekarang". |
| `src/components/providers/tenant-provider.tsx` | Sumber data rekening bank. |

### Technical Decisions

- **Drawer vs Modal:** Menggunakan **Sheet (Drawer)** dari Shadcn untuk pengalaman mobile yang lebih baik (slide-up dari bawah).
- **Static QRIS:** Jika URL QRIS tidak ada di database, tab QRIS disembunyikan.

## Implementation Plan

### Tasks

- [ ] Task 1: Update Schema Documentation (JSON format)
  - Action: Pastikan seed data `tenants` memiliki JSON `bankAccountInfo` yang valid.
- [ ] Task 2: Create WhatsApp Link Utility
  - File: `src/lib/utils.ts`
  - Action: Fungsi `createWaLink(phone, transactionId, amount)` dengan encoding URL yang aman.
- [ ] Task 3: Develop PaymentMethodCard Component
  - File: `src/components/zis/payment-method-card.tsx`
  - Action: UI dengan Tabs (Bank/QRIS). Mapping data bank dari props. Tombol Copy dengan icon `Check` saat sukses.
- [ ] Task 4: Integrate Payment Sheet in Receipt
  - File: `src/components/zis/transaction-receipt.tsx`
  - Action: Bungkus tombol "Bayar Sekarang" dengan `SheetTrigger`. Render `PaymentMethodCard` di dalam `SheetContent`.
- [ ] Task 5: Testing & Validation
  - Action: Verifikasi link WA bisa dibuka dan nomor rekening tersalin bersih (tanpa spasi).

### Acceptance Criteria

- [ ] AC 1: Given "Bayar Sekarang" is clicked, then a Sheet slides up showing available bank accounts.
- [ ] AC 2: Given a bank account, when "Salin" is clicked, then only the numeric digits are copied to clipboard.
- [ ] AC 3: Given the "Konfirmasi WA" button, when clicked, then WhatsApp opens with a pre-filled message containing the correct Transaction ID.
- [ ] AC 4: Given a tenant without QRIS, when paying, then the QRIS tab is hidden or disabled.

## Additional Context

### Dependencies
- `lucide-react` (Icons: Copy, MessageCircle)
- Shadcn `sheet` and `tabs` components.

### Notes
- Pastikan nomor WA admin lembaga juga disimpan di database (bisa di kolom metadata atau field baru). Untuk MVP, gunakan placeholder jika kosong.
