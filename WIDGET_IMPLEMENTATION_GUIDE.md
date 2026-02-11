# Panduan Implementasi Widget Chat-ZIS

## Ikhtisar

Widget Chat-ZIS memungkinkan Anda mengintegrasikan asisten konsultasi zakat langsung ke dalam website Anda. Widget ini menyediakan pengalaman pengguna yang seamless tanpa harus meninggalkan website Anda.

## Cara Implementasi

### 1. Kode Dasar Widget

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

### 2. Implementasi di Berbagai Lokasi

#### Di Footer Website
```html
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
</div>
```

#### Di Sidebar
```html
<div class="sidebar-widget">
  <h3>Konsultasi Zakat</h3>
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
```

#### Fixed Position (Floating Widget)
```html
<div style="position: fixed; bottom: 20px; right: 20px; z-index: 1000;">
  <iframe 
    src="https://chat-zis.com/baznas?view=widget" 
    width="350" 
    height="500" 
    frameborder="0" 
    allow="microphone; autoplay"
    style="border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);"
    title="Chat-ZIS Widget BAZNAS">
  </iframe>
</div>
```

### 3. Styling Tambahan

#### Responsive Design
```css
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
```

#### Custom Styling
```css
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
  background: #059669; /* Emerald 600 */
  color: white;
  padding: 8px 12px;
  font-size: 14px;
  text-align: center;
}
```

## Parameter URL

- `?view=widget` - Aktifkan mode widget (compact)
- `?view=standalone` - Mode standalone (default)

## Ukuran Rekomendasi

### Desktop
- Lebar: 350-400px
- Tinggi: 500-600px

### Mobile
- Lebar: 100% dari container
- Tinggi: 400-500px

### Floating Widget
- Lebar: 300-350px
- Tinggi: 450-500px

## Fitur yang Didukung dalam Mode Widget

1. **Konsultasi Zakat** - Semua fitur konsultasi tetap tersedia
2. **Perhitungan Zakat** - Fungsi perhitungan tetap aktif
3. **Text-to-Speech** - Mendukung TTS untuk pengguna senior
4. **Font Scaling** - Dapat diakses melalui menu aksesibilitas
5. **Citation System** - Referensi tetap ditampilkan
6. **Confirmation Loop** - Proses konfirmasi tetap berfungsi

## Integrasi dengan Sistem Lain

### Dengan Analytics
```html
<script>
  // Track widget usage
  document.addEventListener('DOMContentLoaded', function() {
    const widgetFrame = document.querySelector('.chat-zis-widget');
    widgetFrame.onload = function() {
      // Send event to analytics
      if (typeof gtag !== 'undefined') {
        gtag('event', 'widget_loaded', {
          'event_category': 'Engagement',
          'event_label': 'Chat-ZIS Widget'
        });
      }
    };
  });
</script>

<iframe 
  src="https://chat-zis.com/baznas?view=widget" 
  class="chat-zis-widget"
  width="350" 
  height="500" 
  frameborder="0" 
  allow="microphone; autoplay"
  title="Chat-ZIS Widget BAZNAS">
</iframe>
```

### Dengan Live Chat System
Widget Chat-ZIS dapat digunakan bersamaan dengan sistem live chat lainnya karena berjalan dalam iframe terisolasi.

## Troubleshooting

### Widget Tidak Muncul
- Pastikan URL mengandung `?view=widget`
- Cek apakah SSL aktif
- Pastikan tidak ada adblocker yang memblokir iframe
- Cek apakah domain diizinkan untuk embed

### Tidak Bisa Akses Microphone
- Pastikan SSL aktif
- Cek izin browser
- Pastikan atribut `allow="microphone"` ada

### Tampilan Tidak Responsif
- Sesuaikan ukuran iframe dengan perangkat
- Pastikan CSS tidak mengganggu tampilan
- Gunakan media queries untuk perangkat mobile

## Keamanan

- Widget berjalan dalam iframe terisolasi
- Tidak bisa mengakses data dari host website
- Semua komunikasi dengan API dilakukan secara aman
- PII masking tetap aktif dalam mode widget

## Tips Implementasi

1. **Tempatkan secara strategis** - di tempat yang mudah ditemukan pengguna
2. **Gunakan ukuran yang sesuai** - jangan terlalu besar atau kecil
3. **Pastikan tidak mengganggu** - tidak menghalangi konten utama
4. **Uji di berbagai perangkat** - pastikan tampilan konsisten
5. **Gunakan title yang deskriptif** - untuk aksesibilitas

## Contoh Lengkap

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Website BAZNAS</title>
  <style>
    .floating-widget {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      border-radius: 12px;
      overflow: hidden;
      display: none; /* Hidden by default, shown after user action */
    }
    
    .widget-toggle-btn {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1001;
      background: #059669;
      color: white;
      border: none;
      border-radius: 50%;
      width: 60px;
      height: 60px;
      font-size: 24px;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    
    @media (max-width: 768px) {
      .floating-widget {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 70vh;
        border-radius: 0;
      }
    }
  </style>
</head>
<body>
  <!-- Konten website -->
  <main>
    <h1>BAZNAS - Badan Amil Zakat Nasional</h1>
    <p>Informasi zakat dan konsultasi syariah terpercaya.</p>
  </main>
  
  <!-- Toggle button -->
  <button class="widget-toggle-btn" onclick="toggleWidget()">💬</button>
  
  <!-- Floating widget -->
  <div class="floating-widget" id="chatWidget">
    <iframe 
      src="https://chat-zis.com/baznas?view=widget" 
      width="350" 
      height="500" 
      frameborder="0" 
      allow="microphone; autoplay"
      title="Chat-ZIS Konsultasi Zakat">
    </iframe>
  </div>
  
  <script>
    function toggleWidget() {
      const widget = document.getElementById('chatWidget');
      const btn = document.querySelector('.widget-toggle-btn');
      
      if (widget.style.display === 'none') {
        widget.style.display = 'block';
        btn.style.display = 'none';
      } else {
        widget.style.display = 'none';
        btn.style.display = 'block';
      }
    }
  </script>
</body>
</html>
```

Dengan panduan ini, Anda dapat dengan mudah mengintegrasikan widget Chat-ZIS ke dalam website Anda dan memberikan pengalaman konsultasi zakat yang mulus bagi pengunjung website Anda.