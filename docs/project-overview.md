# Project Overview: Chat-ZIS

## Executive Summary
Chat-ZIS adalah platform chatbot asisten digital berbasis AI yang dirancang khusus untuk lembaga Zakat, Infaq, dan Shodaqoh (ZIS). Sistem ini memungkinkan lembaga untuk menyediakan layanan konsultasi fikih zakat yang otomatis, akurat, dan empatik bagi muzakki. Chat-ZIS menggunakan model Gemini terbaru untuk memahami bahasa slang muzakki dan melakukan perhitungan zakat secara presisi melalui sistem "Safe-Math" di backend. Platform ini kini mendukung kanal komunikasi ganda: Web dan WhatsApp.

## Key Features
- **Multi-tenancy SaaS**: Melayani banyak lembaga (misal: BAZNAS, LAZIS) melalui URL slug yang berbeda dengan branding kustom.
- **WhatsApp Integration**: Integrasi penuh dengan WhatsApp (via Evolution API) yang mendukung multi-instance per lembaga, tombol interaktif untuk akad, dan indikator mengetik yang natural.
- **Intelligent Grounding**: AI memberikan jawaban berdasarkan rujukan PDF resmi yang diunggah oleh masing-masing lembaga di Dashboard Admin.
- **Privacy First (PII Masking)**: Data pribadi muzakki (HP, Nama, Rekening) disensor secara otomatis sebelum dikirim ke AI pihak ketiga.
- **Safe-Math Calculation**: Perhitungan nominal zakat dilakukan di backend menggunakan library `Big.js` untuk menjamin akurasi finansial.
- **Transaction Flow**: Alur lengkap dari hitung zakat, konfirmasi angka, kuitansi digital, hingga instruksi pembayaran via WA.
- **Accessibility Suite**: Fitur Text-to-Speech (TTS) dan pengaturan ukuran font untuk mendukung muzakki senior.

## Tech Stack Summary
- **Frontend**: Next.js 15+ (App Router), React 19, Tailwind CSS, Framer Motion.
- **WhatsApp Engine**: Evolution API (Docker-based), Multi-instance support.
- **AI Engine**: Vercel AI SDK, Google Gemini (Gemini 2.5 Flash-Lite).
- **Backend/Database**: Drizzle ORM, SQLite (Better-SQLite3) for development.
- **Security**: Custom PII Masking, Server-side Admin Auth, Session Isolation (Web & WA).
- **Testing**: Vitest for Unit and Integration testing.

## Repository Structure
- **Type**: Monolith
- **Architecture**: Sidecar architecture (Evolution API) with dynamic routing and React Context.
- **Deployment**: Docker Compose for production-ready infrastructure (Next.js + Evolution API).