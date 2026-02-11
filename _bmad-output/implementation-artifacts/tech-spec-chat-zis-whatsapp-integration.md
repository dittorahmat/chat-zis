---
title: 'Chat-ZIS WhatsApp Integration: Evolution API & Async Processing'
slug: 'chat-zis-whatsapp-integration'
created: '2026-02-10'
status: 'review'
stepsCompleted: [1]
tech_stack: ['Next.js 15', 'Evolution API (Docker)', 'SQLite', 'Gemini AI', 'Webhooks']
code_patterns: ['Asynchronous Webhook Processing', 'Multi-instance Routing', 'Sidecar Container Architecture', 'Interactive WA Buttons']
test_patterns: ['Webhook Loop Prevention', 'Rate Limiting Validation', 'Session Persistence Tests']
---

# Tech-Spec: Chat-ZIS WhatsApp Integration

**Created:** 2026-02-10

## Overview

### Problem Statement
Chat-ZIS saat ini hanya tersedia di platform web. Untuk meningkatkan jangkauan dan kemudahan bagi muzakki (terutama lansia), diperlukan integrasi ke platform WhatsApp yang mendukung banyak lembaga (multi-tenancy) secara efisien dan aman.

### Solution
Implementasi integrasi WhatsApp menggunakan **Evolution API** (Unofficial) yang dijalankan sebagai kontainer Docker berdampingan dengan aplikasi Next.js. Menggunakan pola arsitektur **Asinkron** untuk menangani pesan masuk via Webhooks, memastikan bot tetap responsif dengan fitur indikator mengetik palsu.

### Scope

**In Scope:**
- Setup server Evolution API via Docker Compose di root repositori.
- Pembuatan endpoint Webhook `/api/webhooks/whatsapp` di Next.js.
- Logika **Asynchronous Processing**: Ack Webhook -> Background Gemini call -> Send Response.
- Implementasi **Interactive Gateway**: Akad konsultasi menggunakan tombol WhatsApp.
- Tabel database `wa_sessions` untuk melacak konteks obrolan per nomor WA.
- Fitur **Dashboard Pantau** sederhana di sisi Admin (Configurable privacy).

**Out of Scope:**
- Integrasi WhatsApp Business API Resmi (WABA).
- Fitur Pesan Suara (Voice-to-ZIS).
- OCR Bukti Transfer di WA (Diarahkan ke Web).

---

## Technical Architecture

### Component Diagram
1. **Evolution API (Port 8080)**: Menangani protokol WhatsApp, manajemen session/QR, dan pengiriman pesan.
2. **Next.js Webhook (Port 3000)**: Menerima event pesan, melakukan otentikasi tenant berdasarkan `instanceKey`.
3. **AI Core**: Memproses logika zakat dan grounding dokumen menggunakan Gemini 2.5 Flash-Lite.
4. **SQLite**: Menyimpan metadata session WhatsApp agar bot tidak lupa konteks pesan sebelumnya.

### Workflow Sequence (Asynchronous)
1. **User** mengirim pesan ke WA lembaga.
2. **Evolution API** meneruskan Webhook ke Next.js.
3. **Next.js** segera membalas `200 OK` ke Evolution API dan mengirim perintah `setComposing(true)` (Typing indicator).
4. **Next.js** menjalankan *Background Task* (via `request.waitUntil` atau internal worker):
   - Cek database untuk `tenantId` berdasarkan instance.
   - Panggil Gemini dengan context dari `wa_sessions`.
   - Dapatkan jawaban + citation.
5. **Next.js** memanggil Evolution API `sendMessage` untuk mengirim jawaban akhir ke User.

---

## Implementation Plan

### Tasks

- [ ] **Task 1: Infrastructure Setup (Docker)**
  - Action: Buat file `docker-compose.yml` di root untuk menjalankan Evolution API. Pastikan volume data tersimpan permanen.
- [ ] **Task 2: Database Update (WhatsApp Sessions)**
  - File: `src/db/schema.ts`
  - Action: Tambahkan tabel `wa_sessions` (id, wa_number, tenant_id, last_message, context_json).
- [ ] **Task 3: Webhook Router Implementation**
  - File: `src/app/api/webhooks/whatsapp/route.ts`
  - Action: Handle payload dari Evolution API. Implementasi filter `fromMe` dan logika ekstraksi `instanceKey`.
- [ ] **Task 4: Background AI Processing**
  - Action: Adaptasi logika dari `api/chat/route.ts` agar bisa berjalan di luar request-response loop (Non-streaming back to WA).
- [ ] **Task 5: Interactive Akad (WA Buttons)**
  - Action: Kirim pesan tipe 'Buttons' untuk Akad Konsultasi saat nomor baru menyapa.
- [ ] **Task 6: Admin Dashboard Monitor**
  - File: `src/app/[tenantSlug]/admin/page.tsx`
  - Action: Tambahkan tab "WhatsApp Monitor" untuk melihat log chat real-time (dengan toggle sensor PII).

### Acceptance Criteria
- [ ] **AC 1:** Given a new user chat, when received via WA, then the bot responds with an interactive button for Akad Konsultasi.
- [ ] **AC 2:** Given a user asks for zakat calculation in WA, when verified, then the bot sends a clear summary text and a link to the web for payment.
- [ ] **AC 3:** Given multiple institutions, when each uses its own WA number, then responses remain isolated to their respective grounding documents.
- [ ] **AC 4:** Given a server restart, when back online, then all WA instances automatically reconnect using stored session volumes.

## Additional Context
- **Risk:** Penggunaan API Unofficial berisiko *banned*. Wajib mengimplementasikan *Amanah Chat Playbook* bagi admin.
- **Quota:** Pastikan rate limiting antrean pesan masuk tidak melebihi 15 RPM (Gemini Free Tier).
