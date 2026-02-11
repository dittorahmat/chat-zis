# API Contracts: Chat-ZIS

## Core Chat API (Web)
`POST /api/chat`
Streaming chatbot endpoint.

### Headers
- `x-tenant-slug`: Identitas lembaga.

---

## WhatsApp Webhook API
`POST /api/webhooks/whatsapp`
Menerima pesan dari Evolution API.

### Payload Structure
```json
{
  "event": "messages.upsert",
  "instance": "tenant-slug",
  "data": {
    "key": { "remoteJid": "number@s.whatsapp.net", "fromMe": false },
    "message": { "conversation": "teks pesan" }
  }
}
```

### Flow
1. Next.js menerima payload.
2. Membalas `200 received` ke Evolution API.
3. Proses AI berjalan di latar belakang (Async).

---

## Transaction API
`POST /api/transaction/create`
Mencatat niat transaksi unik muzakki.

### Response
```json
{
  "success": true,
  "transactionId": "BZ-20260210-XXXXXXXX"
}
```

---

## WhatsApp Server Actions
`src/lib/ai/whatsapp-actions.ts`
- **`createWaInstance(slug)`**: Menyiapkan koneksi WhatsApp baru.
- **`fetchWaQrCode(slug)`**: Mengambil QR Code untuk scan admin.
- **`getWaConnectionStatus(slug)`**: Cek lampu hijau/merah koneksi WA.
- **`logoutWaInstance(slug)`**: Memutuskan tautan WhatsApp.