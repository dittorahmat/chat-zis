# Development Guide: Chat-ZIS

## Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose (Untuk WhatsApp)
- Google Gemini API Key

### WhatsApp Setup (Local)
1. Nyalakan infrastruktur sidecar:
   ```bash
   docker compose up -d
   ```
2. Pastikan `EVOLUTION_API_URL` di `.env.local` mengarah ke `http://localhost:8080`.
3. Gunakan dashboard admin lembaga (`/slug/admin`) tab **WhatsApp Center** untuk menghubungkan nomor.

## Common Tasks

### Menambah Kanal Baru
Untuk kanal di luar Web/WA, gunakan sistem Webhook yang sama dan integrasikan dengan `src/lib/security/pii-masker.ts` sebelum mengirim ke AI.

### Debugging WhatsApp
Lihat log kontainer Evolution API:
```bash
docker logs evolution-api -f
```
Atau pantau Webhook payload di **WhatsApp Monitor** pada Dashboard Admin.

### Testing
```bash
# Unit test logika zakat & PII
npm test
```