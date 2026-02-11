---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7]
inputDocuments:
  - '_bmad-output/planning-artifacts/prd.md'
  - '_bmad-output/planning-artifacts/ux-design-specification.md'
  - '_bmad-output/planning-artifacts/research/technical-Grounding-Ayat-Al-Quran-pada-Gemini-API-untuk-Mencegah-Halusinasi-2026-01-29.md'
  - '_bmad-output/planning-artifacts/product-brief-chat-zis-2026-01-29.md'
  - '_bmad-output/brainstorming/brainstorming-session-2026-01-28.md'
workflowType: 'architecture'
project_name: 'chat-zis'
user_name: 'Ditto'
date: '2026-01-29'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
Sistem membutuhkan 30 FR yang mencakup interaksi natural chat (streaming <2s), logika ekstraksi parameter finansial dari slang lokal, pendeteksian niat (Intent detection), hingga manajemen multi-lembaga. Secara arsitektural, ini berarti kita butuh API yang sangat responsif dengan *state management* sesi yang kuat namun tetap menjaga privasi.

**Non-Functional Requirements:**
NFR yang paling mendominasi adalah **Keamanan (UU PDP)** and **Aksesibilitas (WCAG 2.1 AA)**. Sistem harus *zero-knowledge* terhadap data harta muzakki pasca sesi dan tetap bisa diakses dengan nyaman oleh pengguna senior (Ibu Aminah) melalui TTS and penskalaan font.

**Scale & Complexity:**
Proyek ini termasuk kategori kompleksitas tinggi untuk skala MVP karena integrasi AI yang harus *hallucination-free* pada teks suci dan angka finansial.
- Primary domain: Web Full-stack (React/Next.js + Node.js)
- Complexity level: High
- Estimated architectural components: ~8-10 Komponen Inti (Chat Engine, Math Validator, Normalizer, File Grounding, Multi-tenant Router, Security Layer, etc.)

### Technical Constraints & Dependencies
- **AI Engine:** Gemini 2.5 Flash (Batas Free Tier: 10 RPM / 250 RPD).
- **Fallback:** OpenRouter sebagai cadangan jika Gemini mengalami *downtime*.
- **Storage:** SQLite for efisiensi MVP, bermigrasi ke PostgreSQL untuk skalabilitas produksi.
- **Infrastruktur:** VPS deployment (bukan Serverless) untuk kontrol penuh atas data and biaya.

### Cross-Cutting Concerns Identified
- **Numeral Slang Normalization:** Mempengaruhi hampir seluruh alur input data.
- **Privacy & PII Masking:** Harus diimplementasikan di level middleware sebelum menyentuh AI.
- **Multi-tenancy Branding:** Mempengaruhi *theming* dinamis pada widget sesuai identitas lembaga klien.

## Starter Template Evaluation

### Primary Technology Domain
**Full-stack Web Application** (Widget + Standalone App).

### Starter Options Considered
1.  **create-next-app (Official):** Murni tapi butuh waktu setup manual yang banyak.
2.  **shadcn/ui Next.js Template:** Terintegrasi dengan identitas visual, sangat cepat untuk UI prototyping.

### Selected Starter: Next.js 15 + Shadcn UI Template + Drizzle ORM

**Rationale for Selection:**
- **Next.js 15 (App Router):** Standar industri untuk performa tinggi dan integrasi API route yang mulus.
- **Shadcn UI:** Memenuhi spesifikasi visual "Warm Emerald" dengan aksesibilitas Radix UI bawaan.
- **Drizzle ORM:** Dipilih karena jauh lebih ringan dibanding Prisma (tanpa binary berat), memiliki dukungan TypeScript kelas satu, dan sangat mudah untuk migrasi dari SQLite ke PostgreSQL (cukup ganti driver).

**Initialization Command:**

```bash
# Clone template, install shadcn, dan pasang drizzle
npx create-next-app@latest chat-zis --typescript --tailwind --eslint
npx shadcn-ui@latest init
npm install drizzle-orm better-sqlite3
npm install -D drizzle-kit @types/better-sqlite3
```

**Architectural Decisions Provided by Starter:**
- **Language:** TypeScript (Strict mode).
- **Styling:** Tailwind CSS dengan CSS Variables untuk *Multi-tenancy Branding*.
- **Database Layer:** Drizzle kit untuk migrasi skema otomatis.
- **Folder Structure:** App Router (`src/app`) for pemisahan logika Widget and Standalone.

## Core Architectural Decisions

### Data Architecture
- **Validation Engine:** **Zod** (`zod`). Digunakan untuk validasi input API and sinkronisasi skema database via `drizzle-zod`.
- **Precision Math Library:** **Big.js** (`big.js`). Digunakan untuk kalkulasi zakat guna menghindari *floating point error*.
- **Storage Strategy:** SQLite (Development/MVP) -> PostgreSQL (Production). Skema database wajib mendukung `tenant_id` untuk kesiapan SaaS.

### Authentication & Security
- **Privacy Policy:** **Zero-Knowledge State**. Data harta muzakki hanya disimpan di *Server Memory/Cache* selama sesi aktif and dihapus otomatis dalam 24 jam.
- **PII Masking Layer:** Implementasi middleware untuk mendeteksi and menyensor informasi sensitif (HP, Nama, Rekening) sebelum diteruskan ke API AI eksternal.
- **Access Control:** Domain whitelisting for widget guna mencegah penggunaan ilegal oleh pihak ketiga.

### AI & Communication Patterns
- **Integration Pattern:** **AI-to-Tool Function Calling**. Gemini 2.5 Flash bertugas sebagai *Parameter Extractor* (JSON output), sementara logika kalkulasi dilakukan oleh Backend TypeScript Tool.
- **Reliability Pattern:** **Automatic Fallback**. Sistem akan otomatis beralih ke *OpenRouter (Gemini Pro/Claude)* jika Gemini Flash mencapai batas *Rate Limit*.
- **Communication Protocol:** Server-Sent Events (SSE) atau Streaming Response untuk interaksi chat yang responsif (<2s).

### Frontend Architecture
- **State Management:** React Context + Hooks (Native). Tidak membutuhkan Redux for skala MVP.
- **Theming:** Dynamic CSS Variables based on Tenant Configuration. Memungkinkan lembaga klien mengubah warna primer widget tanpa *re-deploy*.
- **Asset Strategy:** `html-to-image` for fitur "Download Kuitansi/Dalil sebagai Gambar".

## Implementation Patterns & Consistency Rules

### Naming Patterns
- **Database:** Tabel menggunakan format **plural** (contoh: `transactions`, `tenants`) dengan kolom dalam format **snake_case** (contoh: `user_id`, `final_amount`).
- **Files & Folders:** Semua file and direktori wajib menggunakan format **kebab-case** (contoh: `zakat-calculator.tsx`, `api-handler.ts`).
- **Code Symbols:** Nama fungsi komponen and class menggunakan **PascalCase** (contoh: `SpiritualCard`), sementara fungsi utilitas and variabel menggunakan **camelCase** (contoh: `calculateNishab`).

### Structure Patterns
- **Folder Organization:**
    - `src/components/ui`: Komponen pustaka dasar (Shadcn UI murni).
    - `src/components/zis`: Komponen spesifik domain bisnis (Custom components).
    - `src/lib/zis`: Logika murni perhitungan zakat and utilitas syariah (Safe-math logic).
- **Testing Strategy:** **Co-located Tests**. File unit tes diletakkan di direktori yang sama dengan kode yang diuji menggunakan format `[filename].test.ts`.

### Format Patterns
- **API Response Wrapper:** Seluruh respon API wajib mengikuti struktur:
  ```json
  {
    "success": boolean,
    "data": T,
    "error": "String message if success is false"
  }
  ```
- **Date/Time Formats:** Seluruh pertukaran data JSON menggunakan format **ISO 8601 strings**.

### Enforcement Guidelines
- **All AI Agents MUST:**
    - Memvalidasi seluruh parameter finansial menggunakan skema Zod sebelum diproses.
    - Menggunakan library `big.js` untuk setiap operasi aritmatika nominal.
    - Menyertakan unit tes untuk setiap fungsi kalkulasi baru yang ditambahkan di `src/lib/zis`.

## Project Structure & Boundaries

### Complete Project Directory Structure

```text
chat-zis/
├── README.md
├── package.json
├── next.config.ts
├── drizzle.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .env.local
├── src/
│   ├── app/                  # Next.js App Router (Routing & API)
│   │   ├── (standalone)/     # Route Group: Standalone Web App
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx      
│   │   ├── (widget)/         # Route Group: Embedded Widget
│   │   │   ├── layout.tsx    
│   │   │   └── page.tsx      
│   │   ├── api/              # API Endpoints
│   │   │   ├── chat/         # Gemini SSE Streaming
│   │   │   ├── math/         # Safe-Math Tools (Function Calling)
│   │   │   └── tenants/      # Multi-tenant Configuration
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/           # UI Components
│   │   ├── ui/               # Shadcn UI (Atomic)
│   │   ├── zis/              # Domain Components (Custom)
│   │   │   ├── spiritual-card.tsx
│   │   │   ├── transaction-receipt.tsx
│   │   │   └── confirmation-card.tsx
│   │   └── chat/             # Chat UI logic
│   ├── db/                   # Database Layer (Drizzle)
│   │   ├── schema.ts         # Multi-tenant ready schema
│   │   └── index.ts          # Connection client
│   ├── lib/                  # Shared Business Logic
│   │   ├── zis/              # Core Zakat Logic (Safe-math)
│   │   │   ├── calculator.ts
│   │   │   └── normalizer.ts # Numeral intelligence logic
│   │   ├── ai/               # Gemini/OpenRouter config
│   │   ├── security/         # PII Masking & Privacy logic
│   │   └── utils.ts          
│   ├── hooks/                # Custom React Hooks
│   ├── types/                # TypeScript interfaces
│   └── middleware.ts         # Tenant routing & Security
├── public/                   # Static Assets
└── tests/                    # Integration & E2E Tests
```

### Architectural Boundaries

**API Boundaries:**
- Seluruh komunikasi frontend-backend menggunakan format JSON standar via Next.js API Routes.
- Gemini API diisolasi di level server (`src/lib/ai`) and tidak pernah dipanggil langsung dari klien.

**Data Boundaries:**
- Logika hitung zakat (`src/lib/zis`) dipisahkan sepenuhnya dari kode UI agar bisa diuji secara terisolasi tanpa dependensi React.
- Akses database dibatasi hanya melalui Drizzle ORM di folder `src/db`.

### Requirements to Structure Mapping

**Feature Mapping:**
- **Indonesian Numeral Intel:** Implementasi di `src/lib/zis/normalizer.ts`.
- **Safe-Math Logic:** Implementasi di `src/lib/zis/calculator.ts`.
- **Hybrid Multi-tenancy:** Logika deteksi di `src/middleware.ts`, data di `src/db/schema.ts`.
- **Citation Guardian:** Komponen visual di `src/components/zis/spiritual-card.tsx`.

## Architecture Validation Results

### Coherence Validation ✅
Seluruh pilihan teknologi (Next.js 15, Drizzle, Gemini) bekerja secara harmonis. Pemisahan Route Groups `(standalone)` and `(widget)` menjamin isolasi antarmuka yang bersih.

### Requirements Coverage Validation ✅
Seluruh 30 FR telah dipetakan ke struktur proyek yang spesifik. Logika *Safe-Math* and *Numeral Intelligence* memiliki tempat khusus di `src/lib/zis` yang mendukung pengujian terisolasi.

### Implementation Readiness Validation ✅
Keputusan kritis seperti versi library, pola penamaan, and skema keamanan sudah didokumentasikan. Tim pengembang dapat langsung memulai inisialisasi menggunakan perintah yang disediakan.

### Gap Analysis Results
- **Rate Limiting:** Diperlukan penanganan batas 10 RPM Gemini Free Tier.
    - **Solusi:** Implementasi **Upstash Redis** di level middleware untuk melacak kuota per tenant/IP.

### Architecture Completeness Checklist
- [x] Project context thoroughly analyzed
- [x] Scale and complexity assessed
- [x] Technical constraints identified
- [x] Critical decisions documented with versions
- [x] Naming conventions and structure patterns defined
- [x] Complete directory structure defined
- [x] Requirements to structure mapping complete

**Overall Status:** READY FOR IMPLEMENTATION ✅
