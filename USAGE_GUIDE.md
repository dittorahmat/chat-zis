# Panduan Penggunaan Aplikasi Chat-ZIS

## Ikhtisar

Chat-ZIS adalah platform konsultasi zakat berbasis web yang mendukung multi-tenant dan mode widget. Aplikasi ini dapat digunakan dalam dua bentuk:

1. **Standalone Web App** - Aplikasi web lengkap untuk konsultasi zakat
2. **Widget Embeddable** - Widget yang bisa diembed di website lain

## Cara Penggunaan

### 1. Standalone Web App

Untuk mengakses aplikasi dalam mode standalone, cukup kunjungi:

```
https://domain-anda.com/{slug-lembaga}
```

Contoh:
- `https://chat-zis.com/baznas` - Untuk BAZNAS
- `https://chat-zis.com/lazis` - Untuk LAZIS

### 2. Widget Embeddable

Untuk mengembed Chat-ZIS sebagai widget di website Anda, gunakan kode iframe berikut:

#### Kode Dasar Widget
```html
<iframe
  src="https://domain-anda.com/{slug-lembaga}?view=widget"
  width="400"
  height="600"
  frameborder="0"
  allow="microphone; autoplay"
  title="Chat-ZIS Widget">
</iframe>
```

#### Contoh Implementasi Lengkap
```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Website Lembaga ZIS</title>
  <style>
    .chat-widget-container {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      border-radius: 12px;
      overflow: hidden;
    }

    .chat-widget-title {
      background: #059669;
      color: white;
      padding: 8px 12px;
      font-size: 14px;
      text-align: center;
    }

    @media (max-width: 768px) {
      .chat-widget-container {
        position: static;
        margin: 20px auto;
        max-width: 90%;
      }
    }
  </style>
</head>
<body>
  <!-- Konten website Anda -->
  <main>
    <h1>Selamat Datang di Website BAZNAS</h1>
    <p>Informasi zakat dan konsultasi syariah terpercaya.</p>
  </main>

  <!-- Widget Chat-ZIS -->
  <div class="chat-widget-container">
    <div class="chat-widget-title">Konsultasi Zakat</div>
    <iframe
      src="https://chat-zis.com/baznas?view=widget"
      width="350"
      height="500"
      frameborder="0"
      allow="microphone; autoplay"
      title="Chat-ZIS Widget BAZNAS">
    </iframe>
  </div>
</body>
</html>
```

#### Contoh di Footer Website
```html
<footer>
  <div class="footer-content">
    <h3>BAZNAS - Badan Amil Zakat Nasional</h3>
    <p>Jl. Raya Pasar Minggu No. 1, Jakarta</p>

    <!-- Widget Chat-ZIS di Footer -->
    <div class="chat-widget-footer">
      <h4>Butuh Konsultasi Zakat?</h4>
      <iframe
        src="https://chat-zis.com/baznas?view=widget"
        width="300"
        height="400"
        frameborder="0"
        allow="microphone; autoplay"
        title="Chat-ZIS Widget BAZNAS">
      </iframe>
      <p style="font-size: 12px; color: #666; margin-top: 10px;">
        Chat langsung dengan asisten zakat kami
      </p>
    </div>
  </div>
</footer>
```

#### Contoh di Sidebar
```html
<aside class="sidebar">
  <div class="widget-box">
    <h3>Kalkulator Zakat</h3>
    <p>Hitung zakat Anda secara akurat</p>

    <iframe
      src="https://chat-zis.com/baznas?view=widget"
      width="100%"
      height="450"
      frameborder="0"
      allow="microphone; autoplay"
      style="border-radius: 8px;"
      title="Chat-ZIS Widget BAZNAS">
    </iframe>
  </div>
</aside>
```

#### Contoh Responsive
```html
<div class="responsive-chat-widget">
  <style>
    .responsive-chat-widget {
      max-width: 400px;
      margin: 20px auto;
    }

    .responsive-chat-widget iframe {
      width: 100%;
      height: 500px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    @media (max-width: 600px) {
      .responsive-chat-widget iframe {
        height: 400px;
        border-radius: 8px;
      }
    }
  </style>

  <h3>Konsultasi Zakat Online</h3>
  <iframe
    src="https://chat-zis.com/baznas?view=widget"
    frameborder="0"
    allow="microphone; autoplay"
    title="Chat-ZIS Widget BAZNAS">
  </iframe>
</div>
```

#### Parameter URL
- `?view=widget` - Aktifkan mode widget
- `?view=standalone` - Mode standalone (default)

#### Ukuran Rekomendasi
- **Desktop**: 350-400px lebar, 500-600px tinggi
- **Mobile**: 100% lebar, 400-500px tinggi
- **Fixed position**: 300-350px lebar, 450-500px tinggi

#### Catatan Teknis
- Pastikan domain Anda diizinkan untuk embed (CORS policy)
- Widget mendukung TTS dan font scaling
- Semua fungsionalitas utama tetap tersedia dalam mode widget
- Mode widget dioptimalkan untuk ukuran yang lebih kecil

## Fitur Utama

### Multi-Tenant Support
- Setiap lembaga ZIS memiliki URL dan branding sendiri
- Data terisolasi antar lembaga
- Konfigurasi branding khusus (warna, logo, salam pembuka)

### Keamanan & Privasi
- PII (Personally Identifiable Information) masking
- Data pribadi tidak disimpan secara permanen
- Sistem "Zero-Knowledge State"

### Aksesibilitas
- Text-to-Speech (TTS) untuk pengguna senior
- Font scaling (Normal, Besar, Sangat Besar)
- UI yang ramah pengguna

### Grounding Dokumentasi
- AI merujuk pada dokumen resmi lembaga
- Sistem manajemen dokumen untuk administrator
- Citation markers untuk transparansi referensi

### Perhitungan Zakat
- Normalisasi angka slang Indonesia ("1.5jt", "500rb", "10k")
- Sistem konfirmasi sebelum perhitungan
- Perhitungan presisi dengan Big.js

## Mode Widget vs Standalone

### Mode Widget (`?view=widget`)
- Ukuran lebih compact (default 400x600px)
- Tanpa header navigasi lengkap
- Desain yang dioptimalkan untuk embedding
- Cocok untuk website lembaga atau blog

### Mode Standalone
- Full UI experience
- Semua fitur tersedia
- Cocok untuk akses langsung

## Instalasi dan Deployment

### Prasyarat
- Node.js 18+
- npm atau yarn
- Access key untuk Google Gemini API
- Server dengan SSL (untuk production)

### Langkah-langkah Deployment

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd chat-zis
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Konfigurasi environment:**
   ```bash
   # Salin .env.example ke .env dan atur variabelnya
   cp .env.example .env
   ```

   Edit file `.env` dan sesuaikan:
   ```env
   # Database
   DATABASE_URL="file:./sqlite.db"

   # Multi-tenancy
   MULTITENANCY_ENABLED=true
   DEFAULT_INSTITUTION_SLUG="baznas"

   # AI
   GEMINI_API_KEY="your_api_key_here"
   OPENROUTER_API_KEY="your_fallback_key_here"
   ```

4. **Build aplikasi:**
   ```bash
   npm run build
   ```

5. **Jalankan aplikasi:**
   ```bash
   npm start
   ```

6. **(Opsional) Setup PM2 untuk production:**
   ```bash
   npm install -g pm2
   pm2 start "npm run start" --name "chat-zis"
   pm2 startup
   pm2 save
   ```

### Konfigurasi untuk Widget Embed
- Pastikan domain tempat widget akan diembed diizinkan
- Jika menggunakan custom domain, tambahkan ke konfigurasi Next.js
- Untuk production, pastikan SSL aktif untuk semua domain yang akan diembed

### Setup Multi-Tenant
1. Akses halaman admin: `https://domain-anda.com/{slug-lembaga}/admin`
2. Gunakan password admin yang telah dikonfigurasi di database
3. Atur branding (warna, logo, salam pembuka)
4. Upload dokumen referensi (opsional)

## Konfigurasi Multi-Tenant

### Menambahkan Lembaga Baru
1. Akses halaman admin: `/{slug-lembaga}/admin`
2. Gunakan password admin yang telah dikonfigurasi
3. Atur branding dan informasi lembaga
4. Upload dokumen referensi (opsional)

### Upload Dokumen Referensi
- Format: PDF
- Maksimum: 10MB per dokumen
- Hanya admin yang dapat upload
- Dokumen digunakan untuk grounding AI

## API dan Integrasi

### API Chat
Endpoint: `/api/chat`
- Menggunakan Vercel AI SDK
- Mendukung streaming response
- Termasuk tool calling untuk ekstraksi parameter

### Grounding Dokumen
- Dokumen diupload ke Google Gemini File API
- Terhubung ke percakapan berdasarkan tenant
- Mendukung berbagai format (saat ini fokus ke PDF)

## Troubleshooting

### Widget tidak muncul
- Pastikan URL sudah benar dan mencakup `?view=widget`
- Cek apakah domain Anda diizinkan untuk embed (CORS)
- Pastikan lebar dan tinggi iframe cukup
- Cek apakah SSL aktif (penting untuk fitur microphone/TTS)
- Pastikan tidak ada adblocker yang memblokir iframe

### Tidak ada respon dari AI
- Cek koneksi internet
- Pastikan API key Gemini valid
- Cek apakah dokumen grounding aktif (jika digunakan)
- Periksa apakah rate limit API tercapai

### Tidak bisa login ke admin panel
- Pastikan password admin benar
- Cek apakah tenant slug benar
- Pastikan record tenant sudah dibuat di database
- Cek apakah admin password sudah diset di database

### Tidak bisa upload dokumen
- Pastikan ukuran file tidak melebihi 10MB
- Pastikan format file adalah PDF
- Cek apakah API key Gemini memiliki akses ke File API
- Pastikan koneksi internet stabil

### Tampilan tidak responsive
- Pastikan ukuran iframe disesuaikan dengan perangkat
- Cek apakah CSS tidak mengganggu tampilan widget
- Pastikan mode widget diakses dengan parameter `?view=widget`

### Tidak bisa TTS (Text-to-Speech)
- Pastikan izin mikrofon diberikan
- Cek apakah browser mendukung Web Speech API
- Pastikan SSL aktif (diperlukan untuk TTS)
- Cek apakah suara bahasa Indonesia tersedia di sistem

### Error saat build
- Pastikan semua dependencies terinstall
- Cek konfigurasi TypeScript
- Pastikan tidak ada sintaks error di kode
- Cek apakah environment variables lengkap

## Dukungan dan Bantuan

Untuk bantuan lebih lanjut, silakan hubungi tim pengembang atau merujuk ke dokumentasi teknis lengkap.