---
stepsCompleted: ['step-01-init', 'step-02-discovery', 'step-03-success', 'step-04-journeys', 'step-05-domain', 'step-06-innovation', 'step-07-project-type', 'step-08-scoping', 'step-09-functional', 'step-10-nonfunctional', 'step-11-polish']
inputDocuments:
  - '_bmad-output/planning-artifacts/product-brief-chat-zis-2026-01-29.md'
  - '_bmad-output/planning-artifacts/research/technical-Grounding-Ayat-Al-Quran-pada-Gemini-API-untuk-Mencegah-Halusinasi-2026-01-29.md'
  - '_bmad-output/brainstorming/brainstorming-session-2026-01-28.md'
documentCounts:
  briefs: 1
  research: 1
  brainstorming: 1
  projectDocs: 0
classification:
  projectType: web_app
  domain: fintech
  complexity: high
  projectContext: greenfield
workflowType: 'prd'
---

# Product Requirements Document - chat-zis

**Author:** Ditto
**Date:** 2026-01-29

## Executive Summary

**Chat-ZIS** adalah asisten digital berbasis AI (Gemini 2.5 Flash) yang menjembatani muzakki dan lembaga ZIS melalui antarmuka chat yang santai, empatik, namun tetap berwibawa. Produk ini memberikan solusi instan atas hambatan "slow response" konsultasi manual dengan menyediakan jawaban yang akurat secara syariah (didukung dalil) dan prosedural (berdasarkan dokumen lembaga). Inovasi utama terletak pada *Indonesian Numeral Intelligence* yang memahami slang finansial lokal, menjadikannya asisten ZIS paling relevan untuk pasar Indonesia, khususnya dalam menyambut momentum puncak Ramadhan.

---

## Core Vision

### Problem Statement
Muzakki sering bingung mengenai jenis dan kalkulasi zakat yang harus ditunaikan. Konsultasi manual via WhatsApp sering terkendala *slow response*, sementara kalkulator zakat tradisional terasa kaku dan gagal menjawab pertanyaan kontekstual yang kompleks.

### Problem Impact
Kebingungan dan kelambatan respon menyebabkan tertundanya pembayaran zakat, munculnya keraguan spiritual, dan hilangnya potensi penghimpunan dana bagi lembaga ZIS saat momentum kritis.

### Proposed Solution
Membangun chatbot cerdas dengan persona "Ustadz Hangat" yang dibekali fitur **Citation Guardian** (kartu dalil) dan arsitektur modular. Bot menggunakan *Direct File Injection* untuk memastikan kepatuhan pada prosedur spesifik lembaga tanpa kompleksitas sistem RAG tradisional.

---

## Target Users

### Primary Users
- **Fahmi (The Tech-Savvy Professional):** Karyawan milenial yang butuh kecepatan, akurasi, dan transaksi mobile-first.
- **Ibu Aminah (The Devout Senior):** Pengguna senior yang menghargai adab, kesabaran, dan penjelasan yang menyejukkan hati.

### Secondary Users
- **Admin Lembaga ZIS (The Enabler):** Staff operasional yang mengelola pengetahuan lembaga (PDF) dan konfigurasi identitas bot untuk efisiensi CS.

---

## User Journeys

### Journey 1: Kecepatan Transaksi (Fahmi)
Fahmi menghitung zakat dari bonus kantor via widget HP, mendapatkan angka final dan dalil dalam 1 menit, menyalin nomor rekening, dan segera melakukan transfer.

### Journey 2: Konsultasi Mendalam (Ibu Aminah)
Ibu Aminah berdiskusi soal zakat perhiasan di standalone web, mendapatkan penjelasan sabar dan kartu dalil yang menenangkan, lalu membagikan ringkasannya ke grup WhatsApp keluarga.

### Journey 3: Pembaruan Data Operasional (Admin)
Admin memperbarui harga beras lokal via upload PDF di backend manual, memastikan bot mengenali data baru melalui fitur 'Preview as Bot' sebelum dipublish.

### Journey 4: Penanganan Topik (Error Recovery)
Sistem merespon pertanyaan keislaman umum (misal: hukum crypto) dengan baik, namun menolak pertanyaan non-islami (misal: resep masakan) secara santun dan mengarahkan kembali ke topik ZIS.

---

## Success Criteria

### User & Business Success
- **Donation Conversion:** 20% user yang selesai menghitung zakat mengklik link donasi/nomor rekening.
- **Operational Efficiency:** Penurunan beban tanya-jawab CS manual sebesar 50% saat Ramadhan.
- **Task Completion:** 90% muzakki menyelesaikan kalkulasi hingga angka final dalam < 3 menit.

### Technical Success
- **Dalil Integrity:** 100% akurasi kutipan ayat/hadits terhadap database terverifikasi.
- **Responsive Experience:** Respon awal (*streaming*) muncul dalam < 2 detik.
- **High Availability:** 99.9% uptime selama periode puncak Ramadhan.

---

## Product Scope

### MVP - Minimum Viable Product (Phase 1)
- **Core Engine:** Gemini 2.5 Flash dengan Persona "Ustadz Hangat".
- **Capabilities:** ZIS & Fidyah Calculator, Indonesian Numeral Intelligence, Citation Guardian (Teks).
- **Interface:** Hybrid Embedded Widget (iFrame) & Standalone Web Page.
- **Admin:** Manual backend file injection (PDF/Docx) dan konfigurasi identitas dasar.

### Growth & Vision (Phase 2 & 3)
- **Growth:** Integrated Payment Gateway, Session Sync (QR), Admin Dashboard (Self-service).
- **Vision:** Visual Faraid Mapper, Islamic Life Planner, Voice-to-Fatwa.

---

## Domain-Specific Requirements

- **Safe-Math Logic:** Gemini sebagai 'Parameter Extractor', Backend (TypeScript) sebagai penghitung presisi.
- **Privacy (UU PDP):** Penghapusan otomatis riwayat harta dalam 24 jam; sensor data pribadi (PII Masking) sebelum ke API luar.
- **Adab Agreement:** Disclaimer ramah di awal chat sebagai akad kesepahaman batasan bot.

---

## Innovation & Novel Patterns

- **Indonesian Numeral Intelligence:** Penanganan cerdas slang "jt", "rb", "k" dan ambiguitas titik/koma desimal.
- **Hybrid Persona:** Keseimbangan antara kecepatan fintech dengan empati ustadz (Adaptive Greeting & Closing Du'a).
- **Low-Latency Grounding:** Penggunaan Gemini File API untuk akurasi data lembaga tanpa beban sistem RAG konvensional.

---

## Web App Specific Requirements

- **Flexible Tenant Model:** Toggle ON/OFF untuk mode SaaS (slug-based) atau Standalone.
- **Widget Security:** Domain whitelisting, Rate limiting per IP, dan isolasi iFrame yang aman.
- **Inclusivity Suite:** Font scaling, Text-to-Speech (TTS) dengan opsi suara natural, dan High Contrast mode.

---

## Functional Requirements (Capability Contract)

- **FR1-FR6 (Interaction):** Natural chat, Streaming, <2s latency, Session persistence, TTS, Font scaling.
- **FR7-FR11 (Logic):** Slang numeral handling, Separator ambiguity handling, ZIS calculation, Dalil display, Confirmation card.
- **FR12-FR15 (Knowledge):** Direct Grounding, Intent detection (ZIS vs Islam vs Off-topic), Disclaimer adab.
- **FR16-FR18 (Donation):** Display rekening/link, Copy-to-clipboard, Share to WhatsApp.
- **FR19-FR23 (Admin):** Multi-tenancy toggle, SaaS slug routing, Manual PDF injection, Identity config, Domain whitelisting.
- **FR24-FR27 (Security/Rel):** Auto-delete history, PII Masking, Rate limiting, AI Fallback mechanism.
- **FR28-FR30 (Persona):** Adaptive Greeting, Re-play TTS, Closing Du'a.

---

## Non-Functional Requirements

- **Performance:** Respon awal < 2 detik; Komputasi Safe-Math < 500ms.
- **Security:** Enkripsi TLS 1.3; Zero-knowledge pada data harta pasca sesi.
- **Scalability:** Vertical scaling pada VPS (over-provisioned 2x lipat sebelum Ramadhan).
- **Accessibility:** Standar WCAG 2.1 Level AA; Touch target min 44x44 pixel.
- **Reliability:** 99.9% VPS stability; Fallback otomatis < 5 detik via OpenRouter.

---
**PRD Finalized: 2026-01-29**