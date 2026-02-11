---
stepsCompleted: [1, 2, 3, 4, 5]
inputDocuments:
  - '_bmad-output/brainstorming/brainstorming-session-2026-01-28.md'
  - '_bmad-output/planning-artifacts/research/technical-Grounding-Ayat-Al-Quran-pada-Gemini-API-untuk-Mencegah-Halusinasi-2026-01-29.md'
date: 2026-01-29
author: Ditto
---

# Product Brief: chat-zis

## Executive Summary

**Chat-ZIS** adalah asisten digital berbasis AI (Gemini 2.5 Flash) yang dirancang untuk menjembatani muzakki dan lembaga ZIS melalui antarmuka chat yang santai, empatik, namun tetap berwibawa. Produk ini bertujuan menghilangkan hambatan "slow response" dari ustadz konvensional dengan menyediakan jawaban instan yang akurat secara syariah (didukung dalil) dan prosedural (berdasarkan dokumen lembaga), terutama untuk menyambut momentum puncak Ramadhan.

---

## Core Vision

### Problem Statement
Muzakki seringkali merasa bingung mengenai jenis zakat yang harus mereka tunaikan dan cara menghitungnya secara rinci. Solusi saat ini, seperti bertanya pada ustadz via WhatsApp, sering terkendala oleh respon yang lambat (*slow response*), sementara kalkulator zakat tradisional terasa terlalu kaku dan tidak mampu menjawab pertanyaan kontekstual yang spesifik.

### Problem Impact
Kebingungan dan kelambatan respon ini menyebabkan tertundanya pembayaran zakat, munculnya keraguan dalam beribadah, dan hilangnya potensi penghimpunan dana bagi lembaga ZIS karena muzakki kehilangan momentum untuk berdonasi.

### Why Existing Solutions Fall Short
- **WhatsApp Ustadz:** Terbatas pada ketersediaan waktu manusia, tidak bisa melayani ribuan orang secara simultan.
- **Kalkulator Zakat Web:** Hanya menyediakan angka tanpa penjelasan hukum atau empati, gagal menangani skenario "bagaimana jika" yang kompleks.
- **Generic AI Search:** Risiko halusinasi ayat Al-Quran dan ketidaksesuaian dengan prosedur spesifik lembaga tertentu.

### Proposed Solution
Membangun chatbot cerdas dengan persona "Ustadz Hangat" (relatable) yang dibekali fitur **Citation Guardian** (kartu dalil otomatis) dan arsitektur modular yang memisahkan *Ingestion Service* (validasi dokumen lembaga) dan *Interaction Service* (mesin chat Gemini). Bot ini akan fokus pada Zakat, Infaq, dan Shodaqoh sebagai prioritas utama MVP.

### Key Differentiators
- **Authority with Empathy:** Keseimbangan antara gaya bicara santai seperti teman dengan transparansi dalil yang bisa diverifikasi user.
- **Verified Grounding:** Menggunakan *Direct File Injection* untuk memastikan bot mengikuti aturan teknis lembaga tanpa perlu sistem RAG yang rumit.
- **Modular & Resilient:** Arsitektur yang memvalidasi integritas dokumen (PDF/Docx) sebelum digunakan sebagai basis pengetahuan.

---

## Target Users

### Primary Users

#### 1. Fahmi (The Tech-Savvy Professional)
- **Profil:** Karyawan milenial/Gen-Z yang mengutamakan efisiensi dan transaksi mobile-first.
- **Motivasi:** Ingin beribadah dengan benar tanpa harus menyisihkan waktu khusus untuk konsultasi tatap muka.
- **Pain Point:** Respon lambat dari admin manusia dan kalkulator web yang kaku.
- **Success Vision:** Mendapatkan angka zakat yang akurat dan bisa langsung membayar via handphone dalam hitungan menit.

#### 2. Ibu Aminah (The Devout Senior)
- **Profil:** Pengguna senior yang menghargai adab, kesabaran, dan penjelasan yang didukung dalil kuat.
- **Motivasi:** Memastikan kebersihan harta melalui zakat dengan keyakinan spiritual yang mantap.
- **Pain Point:** Bot yang terasa "dingin" atau bahasa teknologi yang terlalu kaku dan membingungkan.
- **Success Vision:** Merasa seperti sedang berkonsultasi dengan ustadz asli yang bijak, sabar, dan menyejukkan hati.

### Secondary Users

#### Admin Lembaga ZIS (The Enabler)
- **Profil:** Staff operasional atau IT lembaga ZIS yang mengelola konfigurasi bot.
- **Peran:** Mengupload panduan lembaga (PDF/Docx) dan mengatur identitas bot agar selaras dengan branding lembaga.
- **Value:** Mengurangi beban administrasi menjawab pertanyaan berulang secara signifikan (efisiensi operasional).

---

## User Journey

### Entry Point A: Embedded Widget
1. **Discovery:** User sedang membaca info program di website lembaga ZIS.
2. **Interaction:** Membuka widget chat untuk bertanya hal teknis (misal: prosedur transfer).
3. **Contextual Value:** Bot memberikan jawaban instan berdasarkan dokumen khusus lembaga tersebut.

### Entry Point B: Standalone Website
1. **Discovery:** User mengklik link konsultasi dari broadcast WhatsApp atau media sosial.
2. **Interaction:** Percakapan mendalam di layar penuh untuk topik kompleks (misal: hitung waris/zakat mal tahunan).
3. **Aha! Moment:** Visualisasi yang jelas dan kemudahan akses di berbagai perangkat (Session Sync).

---

## Success Metrics

### User Success
- **Confident Calculation:** 90% muzakki menyelesaikan kalkulasi zakat hingga mendapatkan angka final.
- **High Trust Interaction:** User memberikan feedback positif pada kartu dalil yang ditampilkan.
- **Relatable Companion:** Rata-rata user melakukan minimal 3-5 pertukaran pesan per sesi, menunjukkan kenyamanan dalam berdiskusi.

### Business Objectives
- **Donation Conversion:** Target 20% dari user yang menyelesaikan kalkulasi mengklik link pembayaran/donasi (Moment-based CTA).
- **Operational Efficiency:** Penurunan beban tanya-jawab admin manusia (CS) sebesar 50% selama Ramadhan.
- **Brand Authority:** Bot menjadi referensi utama muzakki lembaga tersebut dalam mencari jawaban hukum ZIS praktis.

### Key Performance Indicators (KPI)
- **Dalil Integrity:** 100% akurasi kutipan ayat/hadits (diverifikasi sistem terhadap database statis).
- **Service Availability:** 99.9% uptime selama bulan Ramadhan (Skalabilitas Serverless).
- **First Response Time:** < 2 detik (Streaming response via Gemini 2.5 Flash).
- **Cost Efficiency:** Biaya API rata-rata di bawah $0.05 per sesi melalui optimalisasi Context Caching.

---

## MVP Scope

### Core Features
- **Persona Engine:** Implementasi "Ustadz Hangat" melalui system instruction Gemini 2.5 Flash.
- **Direct Grounding:** Fitur pembacaan dokumen lembaga (PDF/Docx) melalui Gemini File API.
- **Unified Interface:** Widget embedded (iFrame) dan Standalone Web page.
- **ZIS Calculator:** Logika hitung zakat mal, profesi, dan fidyah terintegrasi dalam chat.
- **Citation Guardian:** Komponen UI kartu dalil untuk transparansi rujukan ayat/hadits.
- **Streaming Response:** Pengalaman chat real-time yang responsif.
- **Basic Multi-tenancy:** Isolasi data dasar untuk melayani banyak lembaga ZIS.

### Out of Scope for MVP
- **Faraid (Waris) Visual Mapper:** Ditunda karena kompleksitas visualisasi dan logika hukum yang luas.
- **Advanced Gamification:** Fitur seperti *Barakah Garden* ditunda untuk fokus pada transaksi inti.
- **AI Vision:** Fitur scan emas/perhiasan menggunakan kamera.
- **Blockchain Transparency:** Integrasi pencatatan transaksi di ledger terdesentralisasi.

### MVP Success Criteria
- **Ramadhan Readiness:** Aplikasi stabil dan teruji sebelum 1 Ramadhan.
- **User Trust:** 0 kasus kesalahan kutipan ayat atau nomor rekening lembaga.
- **High Completion:** Rata-rata user mencapai tahap akhir (angka zakat) tanpa kesulitan teknis.

### Future Vision
**Chat-ZIS** berevolusi menjadi **Islamic Life Assistant** yang mendampingi muzakki sepanjang tahun, menyediakan perencanaan keuangan syariah, pemetaan waris otomatis, hingga integrasi ekosistem pembayaran syariah yang menyeluruh di tingkat nasional.

---

<!-- Content will be appended sequentially through collaborative workflow steps -->