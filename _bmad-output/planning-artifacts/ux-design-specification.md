---
stepsCompleted: ['step-01-init', 'step-02-discovery', 'step-03-core-experience', 'step-04-emotional-response', 'step-05-inspiration', 'step-06-design-system', 'step-07-defining-experience', 'step-08-visual-foundation', 'step-09-design-directions', 'step-10-user-journeys', 'step-11-component-strategy', 'step-12-ux-patterns', 'step-13-responsive-accessibility']
inputDocuments:
  - '_bmad-output/planning-artifacts/prd.md'
  - '_bmad-output/planning-artifacts/product-brief-chat-zis-2026-01-29.md'
  - '_bmad-output/planning-artifacts/research/technical-Grounding-Ayat-Al-Quran-pada-Gemini-API-untuk-Mencegah-Halusinasi-2026-01-29.md'
---

# UX Design Specification chat-zis

**Author:** Ditto
**Date:** 2026-01-29

---

## Executive Summary

### Project Vision
Menciptakan pengalaman konsultasi zakat digital yang melampaui sekadar kalkulator statis. **Chat-ZIS** bertujuan menjadi jembatan spiritual dan finansial yang menggabungkan kecepatan teknologi AI (Gemini 2.5 Flash) dengan adab kesantunan ustadz asli, guna meningkatkan kepercayaan dan kenyamanan muzakki dalam beribadah.

### Target Users
- **The Tech-Savvy Muzakki (Fahmi):** Menginginkan interaksi cepat, responsif, dan frictionless (minim hambatan). Fokus UX: Streaming responses, Quick actions, dan Copy-to-clipboard.
- **The Devout Senior (Ibu Aminah):** Menginginkan validitas dalil, keterbacaan yang tinggi, dan empati. Fokus UX: Font scaling, Text-to-Speech, dan narasi yang menyejukkan.
- **The Operational Admin:** Membutuhkan transparansi atas apa yang dikatakan bot kepada umat dan kemudahan pengelolaan data via backend.

### Key Design Challenges
- **Balancing Speed and Solemnity:** Menciptakan transisi yang mulus antara obrolan santai dan momen khidmat (misal: saat membaca ayat atau niat zakat).
- **Numeral Slang Interpretation:** Menyajikan konfirmasi angka (misal: "1.5jt") secara elegan tanpa menginterupsi alur percakapan secara kasar.
- **Multitenancy Branding:** Memastikan widget tetap terlihat sebagai bagian dari website lembaga klien namun memiliki identitas visual "Chat-ZIS" yang konsisten.

### Design Opportunities
- **Visual Citation Cards:** Menampilkan rujukan ayat/hadits dalam format kartu yang estetik, meningkatkan rasa percaya dan keinginan untuk berbagi (viralitas).
- **Proactive Empathy:** Menggunakan trigger waktu (Ramadhan, waktu shalat) untuk menyesuaikan sapaan bot, menciptakan koneksi emosional yang lebih dalam dengan muzakki.

---

## Core User Experience

### Defining Experience
Pengalaman inti Chat-ZIS berpusat pada **"Niyyah-to-Numbers Flow"**—sebuah proses konversi niat ibadah user menjadi angka kalkulasi yang presisi melalui dialog yang empatik. Inti dari pengalaman ini adalah transformasi kebingungan muzakki menjadi keyakinan spiritual yang mantap dalam waktu kurang dari 3 menit.

### Platform Strategy
- **Widget-First Approach:** Mengoptimalkan interaksi instan di website lembaga ZIS untuk kebutuhan cepat (Quick hits).
- **Standalone Web for Depth:** Menyediakan ruang konsultasi layar penuh untuk eksplorasi hukum yang lebih kompleks (Waris/Zakat Mal tahunan).
- **Seamless Hand-off:** Memungkinkan user memulai percakapan di widget dan melanjutkannya di standalone web (atau sebaliknya) tanpa kehilangan data input numerik sebelumnya.

### Effortless Interactions
- **Indonesian Numeral Intelligence:** Bot secara otomatis mengenali slang nominal ("jt", "rb") dan cerdas dalam menangani ambiguitas desimal (titik vs koma) sehingga user tidak perlu memperbaiki format input secara manual.
- **Reasoning Transparency:** Bot secara proaktif menjelaskan logika perhitungannya (misal: "Zakat profesi Anda Rp X karena gaji bruto Rp Y dikurangi biaya Z"), sehingga user tidak perlu bertanya "dari mana angka ini muncul?".

### Critical Success Moments
- **The Contextual Expert Response:** Terjadi saat bot mampu menjawab pertanyaan "Bagaimana jika..." yang spesifik dan kompleks secara instan, memberikan nilai yang sebelumnya hanya bisa didapatkan dari ustadz manusia (namun dengan respon jauh lebih cepat).
- **The Validated Peace of Mind:** Momen saat muzakki melihat hasil hitung disertai dalil pendukung yang sahih, memberikan ketenangan hati untuk segera menunaikan zakat.

### Experience Principles
- **Zero-Friction Numeral Input:** Memahami bahasa finansial lokal sealami mungkin.
- **Empathetic Immediacy:** Respon cepat yang tetap menjaga adab dan kehangatan spiritual.
- **Verified Authority:** Transparansi dalil dan rujukan di setiap langkah.
- **Inclusivity by Default:** Keterbacaan dan aksesibilitas untuk semua usia.

---

## Desired Emotional Response

### Primary Emotional Goals
- **Terbantu & Diperhatikan (Supported & Cared For):** Muzakki harus merasa dibimbing secara personal melalui nada bicara empati dan sapaan adaptif.
- **Spiritual Confidence:** Mengubah keraguan menjadi keyakinan ibadah melalui bukti dalil yang transparan.

### Emotional Journey Mapping
- **Discovery (Penasaran):** Ketertarikan awal muzakki untuk mengeksplorasi kemampuan bot.
- **Core Interaction (Khawatir Salah):** Kecemasan saat memasukkan data harta; ditenangkan oleh konfirmasi yang suportif.
- **Success Moment (Lega & Mantap):** Kepuasan batin setelah mendapatkan jawaban hukum yang jelas dan instruksi pembayaran yang mudah.

### Micro-Emotions
- **Trust (Kepercayaan):** Dibangun melalui transparansi sumber hukum (dalil).
- **Safety (Keamanan):** Rasa aman melalui konfirmasi privasi dan penghapusan data otomatis.
- **Warmth (Kehangatan):** Perasaan didoakan melalui salam dan penutup doa.

### Design Implications
- **High-Clarity Controls:** Tombol berukuran besar dan kontras tinggi untuk meminimalisir rasa "bingung" pada pengguna senior.
- **Never Judge, Always Guide:** Menghindari nada menghakimi; jika nishab belum tercapai, alihkan dengan halus ke opsi sedekah sunnah untuk menjaga perasaan user.
- **Confirmation UX:** Penggunaan kartu konfirmasi teks terbilang untuk memvalidasi angka finansial secara manusiawi.

### Emotional Design Principles
- **Adab First:** Kesantunan di atas kecanggihan fitur.
- **Celebrate Intention:** Mengapresiasi setiap niat baik muzakki dengan doa yang relevan.
- **Privacy is Peace:** Transparansi manajemen data untuk membangun rasa tenang.

---

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis
- **WhatsApp:** Meminjam ritme gelembung chat yang akrab dan kemudahan navigasi bagi pengguna segala usia.
- **Gojek/Grab:** Mengadopsi pola "Instructional Navigation" melalui penggunaan tombol cepat (Quick Replies) untuk mengarahkan alur kerja yang kompleks secara efisien.
- **Tokopedia:** Meminjam pola "Transaction Transparency" di mana rangkuman data disajikan secara sangat jelas sebelum aksi pembayaran/donasi dilakukan.

### Transferable UX Patterns
- **Interactive Bubbles:** Menggunakan komponen visual di dalam gelembung chat (seperti Kartu Dalil atau Kalkulator Mikro) untuk meningkatkan keterlibatan user.
- **Micro-Steppers:** Memecah input data harta yang sensitif menjadi pertanyaan-pertanyaan kecil berurutan yang dibungkus dengan narasi empati ustadz (bukan formulir statis).
- **Contextual Sticky CTA:** Tombol "Bayar Sekarang" atau "Salin Rekening" muncul tepat waktu di akhir sesi kalkulasi.

### Anti-Patterns to Avoid
- **The Wall of Inputs:** Menghindari formulir input yang terlalu panjang dan membosankan di dalam jendela chat.
- **Menu Looping:** Menghindari bot yang terus mengulang menu sapaan awal saat user sedang berada di tengah proses perhitungan serius.
- **Dry Aritmathics:** Menghindari penyajian hasil hitung yang kaku tanpa disertai penjelasan hukum dan doa keberkahan.

### Design Inspiration Strategy
- **Adopt:** Pola chat-based stepper untuk kemudahan input harta.
- **Adapt:** Mengubah gaya "Marketplace Receipt" menjadi "Kuitansi Spiritual" yang memadukan angka nominal, dalil pendukung, dan doa penutup.
- **Enhance:** Menambahkan tombol "Share ke WhatsApp" khusus untuk rangkuman dalil guna meningkatkan viralitas edukasi ZIS.

---

## Design System Foundation

### Design System Choice
**Shadcn UI + Tailwind CSS**

### Rationale for Selection
- **Speed of Development:** Komponen siap pakai yang mempercepat pembuatan UI widget dan dashboard.
- **Full Customizability:** Memungkinkan penyesuaian identitas visual islami (warna Emerald/Olive) tanpa hambatan framework kaku.
- **Accessibility (Radix UI):** Standar aksesibilitas tinggi untuk pengguna senior secara native.
- **Lightweight for Widget:** Optimasi ukuran file JavaScript widget untuk website klien.

### Implementation Approaches
- **The Sanitization Pipeline:** Menggunakan modul normalisasi numerik di backend sebelum data diproses oleh modul kalkulasi.
- **The Rich Component Layer:** Implementasi tipe pesan kustom (Custom Message Types) untuk merender tabel, kartu dalil, dan kuitansi spiritual secara dinamis.

---

## Detailed Experience Mechanics

### 2.1 Defining Experience
**"The Instant Scholar Interaction"**: Muzakki dapat mencurahkan kondisi finansialnya dalam bahasa sehari-hari dan mendapatkan kalkulasi zakat yang akurat, didukung dalil syar'i, serta instruksi pembayaran yang jelas dalam hitungan detik.

### 2.2 User Mental Model
User memperlakukan Chat-ZIS sebagai **Ustadz Digital** yang memahami konteks pribadi (hutang/cicilan) dan memberikan nasihat hukum yang menenangkan hati sebelum proses transaksi.

### 2.3 Success Criteria
- **Mental Ease:** User tidak lelah melakukan input karena bot melakukan ekstraksi angka secara cerdas.
- **Authority Validation:** Kepercayaan terbangun melalui rujukan dalil otomatis.
- **High-Efficiency Handoff:** Kemudahan pindah antar platform tanpa kehilangan data.

### 2.4 Novel UX Patterns
- **Conversational Parameter Extraction:** Dialog natural untuk menggantikan formulir input.
- **Spiritual Receipt UX:** Penyajian hasil hitung dalam format kuitansi estetik yang didoakan dan memiliki instruksi 'Hero Action' (Salin Rekening) yang minim hambatan.

---

## Visual Design Foundation

### Color System
Tema visual utama adalah **"Warm Emerald"** yang dirancang untuk membangkitkan rasa tenang dan khidmat.
- **Primary:** Emerald Green (`#059669`) - Menyimbolkan keberkahan dan pertumbuhan.
- **Secondary:** Warm Beige (`#F5F5F4`) - Memberikan kesan kedekatan dan kehangatan.
- **Accent:** Amber/Gold (`#D97706`) - Digunakan untuk aksi utama (CTA) guna menunjukkan kualitas dan urgensi yang elegan.
- **Background:** Off-white (`#FAFAF9`) - Menjamin kebersihan visual dan kenyamanan membaca dalam durasi lama.

### Typography System
- **Font Utama:** *Plus Jakarta Sans* (Sans-serif modern dengan keterbacaan tinggi di layar mobile).
- **Font Dalil:** *Amiri* atau *Scheherazade New* (Serif klasik untuk teks Arab guna menjaga wibawa teks suci).
- **Accessibility:** Ukuran teks dasar minimal 16px dengan dukungan penskalaan dinamis hingga 24px untuk pengguna lansia.

### Spacing & Layout Foundation
- **Spacing Unit:** Menggunakan basis 8px (Tailwind standard) untuk konsistensi di seluruh komponen.
- **Airy Layout:** Memaksimalkan *white space* di sekitar kartu dalil dan kuitansi agar informasi tidak terasa sesak.
- **Bottom-Heavy Navigation:** Penempatan input dan tombol aksi utama di area jangkauan jempol (area bawah layar) untuk optimalisasi penggunaan satu tangan di perangkat mobile.

### Accessibility Considerations
- **High Contrast Assurance:** Memastikan rasio kontras teks terhadap latar belakang memenuhi standar WCAG 2.1 Level AA.
- **Large Touch Targets:** Semua tombol interaktif (Kirim, Salin, TTS) memiliki area sentuh minimal 44x44 pixel.
- **Screen Reader Support:** Implementasi label ARIA yang deskriptif pada setiap elemen interaktif non-teks.

---

## Design Direction Decision

### Design Directions Explored
Telah dieksplorasi tiga arah visual:
1. **Modern Sanctuary:** Fokus pada ketenangan, kelembutan visual, dan ruang bernafas yang luas.
2. **Fintech Minimalist:** Fokus pada presisi data, efisiensi teknis, dan nuansa profesional perbankan.
3. **Interactive Guide:** Fokus pada elemen dialog yang sangat interaktif dan penggunaan tombol cepat (Quick Replies).

### Chosen Direction: Hybrid Design Strategy
Sistem akan menggunakan pendekatan hibrida untuk menyeimbangkan kebutuhan berbagai persona pengguna:
- **Basis Visual:** Mengadopsi kelembutan dan warna menenangkan dari **Modern Sanctuary**.
- **Mekanisme Interaksi:** Mengadopsi pola efisiensi tombol dari **Interactive Guide**.
- **Penyajian Data:** Mengadopsi gaya tabel rincian yang presisi dari **Fintech Minimalist** khusus untuk bagian kalkulasi akhir.

### Design Rationale
Strategi hibrida dipilih untuk menjamin bahwa muzakki senior (Ibu Aminah) merasa aman dan nyaman secara spiritual, sementara muzakki milenial (Fahmi) tetap mendapatkan kecepatan dan kejelasan data finansial yang mereka butuhkan.

### Implementation Approach
- Penggunaan **Shadcn UI** untuk komponen dasar yang aksesibel.
- Pengembangan komponen kustom seperti `SpiritualCard` (untuk dalil) dan `TransactionReceipt` (untuk hasil hitung).
- Implementasi **Tailwind CSS variables** untuk memudahkan penyesuaian warna primer antar lembaga (SaaS readiness).

---

## User Journey Flows

### 1. Alur Transaksi Cepat (Fahmi)
Fokus pada efisiensi maksimal untuk muzakki yang sudah mengenal sistem.

```mermaid
graph TD
    A[Klik Widget] --> B{User Terdaftar/Pernah Datang?}
    B -- Ya --> C[Sapaan Singkat: 'Ahlan, Pak Fahmi. Siap menyucikan harta kembali?']
    B -- Tidak --> D[Sapaan Lengkap + Perkenalan Ustadz]
    C --> E[Tombol Cepat: Hitung Zakat]
    D --> E
    E --> F[Input Nominal: '10jt']
    F --> G[Confirmation Card: 'Rp 10.000.000, benar?']
    G -- Ubah --> F
    G -- Ya --> H[Kuitansi Spiritual + Dalil Singkat]
    H --> I[Hero Action: Salin Rekening & Tombol Bayar]
```

### 2. Alur Konsultasi Mendalam (Ibu Aminah)
Fokus pada otoritas syariah dan kenyamanan berbagi ilmu.

```mermaid
graph TD
    A[Masuk Standalone Web] --> B[Sapaan Doa Pembuka & Penafian Adab]
    B --> C[Input Pertanyaan Panjang / Voice Note]
    C --> D[Streaming Answer + Kartu Dalil Visual]
    D --> E[Trigger TTS: Dengar Jawaban Suara]
    E --> F[Aksi: Simpan Chat sebagai Gambar / Share WA]
    F --> G[Doa Penutup Sesi]
```

### Journey Patterns
- **Adaptive Greeting:** Bot menyesuaikan sapaan berdasarkan frekuensi kunjungan tanpa menghilangkan identitas lembaga.
- **Confirmation Loop:** Setiap input numerik divalidasi dengan teks terbilang dan opsi [Ubah Angka] untuk memitigasi kesalahan input (typo).
- **Knowledge Share:** Setiap rujukan hukum disertai opsi berbagi gambar premium untuk meningkatkan literasi ZIS.

### Flow Optimization Principles
- **Minimal Steps to Value:** Target 4-5 pertukaran pesan untuk mencapai angka final bagi pengguna tipe Fahmi.
- **Deliberate Pacing:** Jeda antar gelembung chat untuk pengguna senior agar tidak merasa terburu-buru (Aminah).
- **Contextual Fallback:** Menyediakan tombol eskalasi [Tanya Admin] jika bot mendeteksi kebingungan user atau off-topic berkepanjangan.

---

## Component Strategy

### Design System Components
Memanfaatkan library fundamental dari **Shadcn UI** untuk kecepatan dan kepatuhan aksesibilitas:
- **Navigation:** `Accordion` untuk FAQ syariah, `ScrollArea` untuk manajemen riwayat chat.
- **Feedback:** `Popover` untuk definisi istilah instan saat teks di-hover.
- **Layout:** `Card` sebagai bingkai utama widget dan modal kuitansi.

### Custom Components

#### 1. ConfirmationCard
- **Purpose:** Memvalidasi interpretasi angka slang finansial Indonesia secara manusiawi.
- **Rationale:** Mengurangi risiko kesalahan kalkulasi akibat ambiguitas input user.
- **Interaction:** Menampilkan angka normalisasi (Rp) dan teks terbilang disertai tombol [Ya] dan [Ubah].

#### 2. SpiritualCard (Kartu Dalil)
- **Purpose:** Menyajikan rujukan hukum secara khidmat dan estetis.
- **Rationale:** Membangun otoritas dan kepercayaan spiritual muzakki.
- **Interaction:** Mendukung rendering teks Arab berharakat, terjemahan, dan fitur "Download as Image".

#### 3. TransactionReceipt (Kuitansi Spiritual)
- **Purpose:** Memberikan transparansi hitungan dan mempermudah aksi pembayaran.
- **Rationale:** Merupakan 'Hero Component' yang mengonversi konsultasi menjadi aksi nyata.
- **Anatomy:** Ringkasan parameter, Angka final, Doa keberkahan, dan Tombol "Salin Rekening" yang prominen.

### Component Implementation Strategy
- **Atomic Architecture:** Membangun molekul kustom menggunakan token desain Tailwind dari Shadcn UI.
- **Rich Interaction Layer:** Implementasi library `html-to-image` untuk mendukung ekspor kartu dalil dan kuitansi menjadi aset visual yang dapat dibagikan.

### Implementation Roadmap
- **Phase 1 (MVP):** Fokus pada `ConfirmationCard` dan `TransactionReceipt` dasar (Copy action).
- **Phase 2 (Polish):** Implementasi `SpiritualCard` dengan dukungan TTS dan fitur ekspor gambar.
- **Phase 3 (Scaling):** Pengembangan `QuickReplyGrid` yang dinamis berdasarkan histori user.

---

## UX Consistency Patterns

### Button Hierarchy
- **Action Hero (Amber Gold):** Digunakan secara eksklusif untuk tombol konversi akhir (Bayar, Salin Rekening).
- **Guidance Primary (Emerald Green):** Digunakan untuk pilihan navigasi dalam dialog (Ya, Lanjut, Hitung Zakat).
- **Supportive Ghost (Outline):** Digunakan untuk aksi sekunder (Ubah Angka, Lihat Dalil Lengkap).

### Feedback Patterns
- **Typing Indicator:** Animasi 3 titik berdenyut dengan ritme tenang untuk mensimulasikan bot sedang berpikir (bijak).
- **Normalization Feedback:** Konfirmasi instan dalam gelembung chat saat user menginput angka slang (misal: "1jt").
- **Contextual Toasts:** Pesan sukses kecil untuk aksi sistem (misal: nomor rekening berhasil disalin).

### Input Patterns
- **Conversational Sanitization:** Logika Regex di sisi frontend untuk memberikan feedback instan pada input numerik.
- **Hybrid Input Field:** Field teks terbuka disertai tombol Quick Reply (lonjong/pill) yang mengambang di atasnya untuk navigasi cepat.

### Navigation Patterns
- **Safety Exit Policy:** Bot wajib menyediakan tombol [Tanya Admin Manusia] atau [Kembali ke Menu Utama] di setiap akhir sesi buntu.
- **Contextual Re-entry:** Bot mengulang konteks terakhir jika sesi dideteksi idle lebih dari 5 menit untuk membantu user mengingat progresnya.

---

## Responsive Design & Accessibility

### Responsive Strategy
- **Mobile-First Widget:** Desain dioptimalkan untuk lebar minimum 320px dengan navigasi berbasis jempol (bottom-heavy).
- **Expanded Desktop View:** Pada layar > 768px, antarmuka chat didukung oleh Sidebar dinamis yang menampilkan 'Quick Reference Card' (Nishab hari ini) dan materi edukasi ZIS.

### Breakpoint Strategy
- **Mobile:** < 768px (Single column, full width widget window).
- **Desktop:** >= 768px (Split view: Chat window + Resource Sidebar).

### Accessibility Strategy (WCAG 2.1 Level AA)
- **High Contrast Assurance:** Rasio kontras teks terhadap latar belakang minimal 4.5:1 untuk menjamin keterbacaan lansia.
- **Touch Target Optimization:** Seluruh elemen interaktif memiliki area sentuh minimal 44x44 pixel.
- **Multimodal Feedback:** Dukungan Text-to-Speech (TTS) dengan opsi suara natural untuk membacakan dalil dan hasil hitung.
- **Focus Management:** Indikator fokus yang jelas untuk navigasi keyboard bagi pengguna tunadaksa.

### Testing Strategy
- **Low-end Device Validation:** Pengujian pada perangkat dengan spesifikasi RAM rendah untuk menjamin performa animasi tetap mulus.
- **Screen Reader Audit:** Simulasi penggunaan menggunakan VoiceOver/TalkBack untuk memverifikasi kejelasan alur informasi secara auditif.

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->
