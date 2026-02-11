# Chat-ZIS 🌿🤖✨

**Chat-ZIS** adalah platform asisten digital cerdas, inklusif, dan amanah yang dirancang khusus untuk lembaga Zakat, Infaq, dan Shodaqoh (ZIS). Sistem ini mengintegrasikan kecerdasan buatan (Gemini AI) dengan kanal komunikasi paling populer, **Web** dan **WhatsApp**, untuk memberikan layanan konsultasi fikih zakat yang otomatis namun tetap terasa hangat ("Persona Ustadz").

## 🚀 Fitur Utama

- **Multi-channel Access**: Muzakki dapat berkonsultasi via website interaktif atau langsung melalui WhatsApp.
- **WhatsApp Integration**: Menggunakan *Evolution API* (Unofficial) dengan dukungan multi-instance (satu nomor per lembaga), tombol akad interaktif, dan status mengetik natural.
- **Intelligent Grounding**: AI memberikan jawaban akurat berdasarkan rujukan PDF resmi lembaga, meminimalisir risiko halusinasi.
- **Safe-Math Engine**: Perhitungan nominal zakat dilakukan secara presisi di backend menggunakan library `Big.js`, bukan dikalkulasi langsung oleh AI.
- **Privacy First (UU PDP)**: Sensor otomatis data pribadi (HP, Nama, Rekening) sebelum dikirim ke AI, serta kebijakan *Zero-Knowledge* pasca-sesi.
- **Accessibility Suite**: Ramah bagi muzakki senior dengan fitur *Text-to-Speech* (TTS) dan pengaturan ukuran font.
- **Multi-tenancy SaaS**: Arsitektur slug-based yang memungkinkan banyak lembaga (BAZNAS, LAZIS, dll) menggunakan satu platform terintegrasi.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **AI Engine**: [Vercel AI SDK](https://sdk.vercel.ai/) & [Google Gemini 2.5 Flash-Lite](https://aistudio.google.com/)
- **WhatsApp**: [Evolution API](https://evolution-api.com/) (Docker-based)
- **Database**: [Drizzle ORM](https://orm.drizzle.team/) & SQLite (Better-SQLite3)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Logic**: [Big.js](https://mikemcl.github.io/big.js/) (Precision Math)
- **Testing**: [Vitest](https://vitest.dev/)

## 📦 Memulai Pengembangan

### Prasyarat
- Node.js 18+
- Docker & Docker Compose (untuk kanal WhatsApp)
- Google Gemini API Key

### Setup Lokal
1. Clone repositori:
   ```bash
   git clone https://github.com/dittorahmat/chat-zis.git
   cd chat-zis
   ```
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Konfigurasi Environment:
   Copy `.env.example` ke `.env.local` dan lengkapi variabel berikut:
   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_key_here
   EVOLUTION_API_URL=http://localhost:8080
   EVOLUTION_API_KEY=bmad_secret_key_123
   ```
4. Setup Database:
   ```bash
   npx drizzle-kit push
   npx tsx src/db/seed.ts
   ```
5. Jalankan Aplikasi:
   ```bash
   # Nyalakan kanal WhatsApp (Evolution API)
   docker compose up -d

   # Jalankan Web App
   npm run dev
   ```

## 🧪 Pengujian
Jalankan suite pengujian komprehensif (60+ tests):
```bash
npm test
```

## 📄 Lisensi
Proyek ini dikembangkan untuk kemaslahatan umat. Silakan merujuk pada file LICENSE untuk detail penggunaan.

---
*Developed with Heart and Code by Ditto & BMad Master.*
