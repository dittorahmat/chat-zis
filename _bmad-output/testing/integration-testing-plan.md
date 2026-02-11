---
title: 'Chat-ZIS Integration Testing Plan'
slug: 'chat-zis-integration-testing-plan'
created: '2026-01-30'
status: 'in-progress'
planned_by: 'Development Team'
---

# Chat-ZIS Integration Testing Plan

**Status:** 🔄 IN PROGRESS  
**Created Date:** 2026-01-30

## Overview

Rencana pengujian integrasi menyeluruh untuk memastikan semua komponen Chat-ZIS bekerja bersama dengan baik. Pengujian ini akan mencakup semua fitur utama dan alur pengguna yang kompleks.

## Testing Scope

### 1. Multi-Tenant Functionality
- [ ] Validasi routing tenant dinamis
- [ ] Validasi perubahan branding berdasarkan tenant
- [ ] Validasi isolasi data antar tenant
- [ ] Validasi metadata API per tenant

### 2. Chat & AI Integration
- [ ] Alur percakapan lengkap dari awal hingga akhir
- [ ] Fungsi streaming teks bekerja dengan lancar
- [ ] Integrasi Gemini API berfungsi dengan baik
- [ ] Tool calling berfungsi (extract_parameters, calculate_zakat)
- [ ] Grounding dokumentasi aktif saat dokumen tersedia

### 3. Security & Privacy Features
- [ ] PII masking bekerja di semua input pengguna
- [ ] Reverse masking bekerja di sisi klien
- [ ] Data tidak terekam di log server
- [ ] Session storage aman dan terisolasi

### 4. Financial Calculation Features
- [ ] Numeral normalization bekerja dengan semua format slang
- [ ] Safe-math calculation akurat
- [ ] Confirmation loop berfungsi dengan benar
- [ ] Transaction receipt dihasilkan dengan benar

### 5. Accessibility Features
- [ ] Font scaling bekerja di seluruh antarmuka
- [ ] TTS berfungsi dengan suara Indonesia
- [ ] Wave animation muncul saat TTS aktif
- [ ] Semua fitur aksesibilitas persisten

### 6. Knowledge Management
- [ ] Upload dokumen ke Gemini API berhasil
- [ ] Toggle aktif/non-aktif dokumen berfungsi
- [ ] Hapus dokumen menghapus dari Gemini dan DB
- [ ] Grounding aktif ketika dokumen tersedia

### 7. Citation & References
- [ ] Parsing format [^ID] bekerja dengan benar
- [ ] Citation badge muncul dan berfungsi
- [ ] Footnotes muncul di bawah pesan
- [ ] Popover menampilkan informasi dokumen dengan benar

### 8. Agreement & Consent
- [ ] Adab agreement modal muncul dan berfungsi
- [ ] Chat input terkunci sampai persetujuan
- [ ] Status persetujuan persisten per tenant
- [ ] Private browsing tidak crash aplikasi

## Testing Scenarios

### Scenario 1: Full User Journey (New Tenant)
1. Pengguna mengakses `/baznas`
2. Adab agreement muncul dan disetujui
3. Pengguna menyebutkan "gaji saya 10jt"
4. Sistem menampilkan confirmation card
5. Pengguna menyetujui dan sistem menghitung zakat
6. Sistem menampilkan receipt transaksi

### Scenario 2: Knowledge-Guided Session
1. Administrator mengupload dokumen ke `/baznas/admin`
2. Pengguna mengakses `/baznas` dan bertanya sesuai dokumen
3. AI merespon dengan referensi ke dokumen yang diupload
4. Citation badge muncul di respon AI

### Scenario 3: Accessibility Session
1. Pengguna menaikkan ukuran font ke "Sangat Besar"
2. Pengguna menyetel kecepatan TTS ke "Lambat"
3. Pengguna melakukan sesi konsultasi normal
4. Semua teks dapat dibaca dengan jelas dan TTS berfungsi

### Scenario 4: Multi-Tenant Isolation
1. Pengguna membuka `/baznas` di tab 1
2. Pengguna membuka `/lazis` di tab 2
3. Data dan preferensi tidak bercampur antar tenant
4. Setiap tenant memiliki dokumen dan konfigurasi sendiri

## Testing Approach

### Automated Testing
- Unit tests untuk semua fungsi utama
- Integration tests untuk alur bisnis utama
- E2E tests untuk user journeys utama

### Manual Testing
- Cross-browser compatibility
- Mobile responsiveness
- Accessibility audit
- Performance testing

## Success Criteria

- [ ] Semua komponen utama berfungsi bersama tanpa error
- [ ] Tidak ada kebocoran data antar tenant
- [ ] Semua fitur keamanan berfungsi sebagaimana mestinya
- [ ] Performa sistem memenuhi standar (respon < 2 detik)
- [ ] Semua alur pengguna utama dapat diselesaikan tanpa hambatan

## Next Steps

1. Eksekusi pengujian otomatis
2. Lakukan pengujian manual berdasarkan skenario
3. Dokumentasikan temuan dan perbaiki isu
4. Ulangi pengujian setelah perbaikan