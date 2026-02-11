# Architecture Documentation: Chat-ZIS

## System Architecture
Chat-ZIS menggunakan arsitektur **Hybrid Multi-tenant** berbasis Next.js dengan pola **Sidecar Infrastructure**.

### Communication Channels
1. **Web Channel (Streaming)**:
   - Menggunakan Vercel AI SDK untuk pengalaman chat real-time.
   - Grounding dilakukan per sesi berdasarkan identitas lembaga.
2. **WhatsApp Channel (Asynchronous)**:
   - Menggunakan **Evolution API** sebagai sidecar server dalam kontainer Docker.
   - Alur asinkron: Webhook Ack -> Background AI Processing -> Send Message Back.
   - Mendukung multi-instance (satu nomor per lembaga).

### Multi-tenancy Model
- **Routing**: Dikelola oleh `src/proxy.ts` (Web) dan Webhook Dispatcher (WA) berdasarkan `instanceKey`.
- **Knowledge Isolation**: Dokumen rujukan PDF terisolasi per lembaga. Gemini hanya mengakses file milik lembaga terkait.
- **Branding**: Warna primer dan sapaan bot diatur di database dan diaplikasikan secara dinamis.

## AI Interaction Flow (Safe-Math & WhatsApp)
1. **Input**: Muzakki chat melalui Web atau WhatsApp.
2. **Security Layer**: `maskPII` mensensor data sensitif sebelum diproses AI.
3. **Intent Engine**:
   - Jika di Web: Streaming respon langsung.
   - Jika di WA: Mengirim perintah "composing" (mengetik) ke Evolution API selagi AI memproses jawaban di latar belakang.
4. **Calculations**: Parameter finansial diekstrak oleh AI dan dihitung secara presisi oleh backend menggunakan `Big.js`.
5. **Output**: Jawaban hangat disertai kutipan dalil dan instruksi pembayaran.

## Data Architecture
- **SQLite (better-sqlite3)**: Database utama untuk profil lembaga, manajemen rujukan, log transaksi, dan sesi WhatsApp.
- **wa_sessions**: Tabel khusus untuk melacak konteks obrolan muzakki di WhatsApp (state management asinkron).
- **Gemini File API**: Penyimpanan remote untuk PDF rujukan lembaga.

## Security & Privacy approach
- **Universal Masking**: Sensor PII otomatis berlaku untuk semua kanal (Web/WA/Logs).
- **WA Interactive Gateway**: Mewajibkan akad via tombol WA sebelum muzakki dapat berkonsultasi.
- **Admin Auth & Monitoring**: Akses admin dilindungi token cookie dan menyediakan fitur "Monitor WhatsApp" untuk pengawasan operasional yang amanah.