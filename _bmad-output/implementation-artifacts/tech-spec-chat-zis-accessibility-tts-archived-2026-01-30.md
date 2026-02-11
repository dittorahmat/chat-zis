---
title: 'Chat-ZIS Accessibility & TTS Suite'
slug: 'chat-zis-accessibility-tts'
created: '2026-01-30'
status: 'review'
stepsCompleted: [1, 2, 3]
tech_stack: ['Next.js 15', 'Web Speech API', 'React Context', 'Tailwind CSS', 'Framer Motion']
files_to_modify: ['src/app/globals.css', 'src/components/chat/chat-bubble.tsx', 'src/components/chat/chat-header.tsx', 'src/components/providers/accessibility-provider.tsx', 'src/hooks/use-accessibility.ts']
code_patterns: ['Web Speech Synthesis Adapter', 'Dynamic CSS Variable Injection', 'Audio Visualizer Component', 'Audio Lifecycle Management']
test_patterns: ['TTS language filtering tests', 'Font scaling layout stress tests']
---

# Tech-Spec: Chat-ZIS Accessibility & TTS Suite

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki senior (Ibu Aminah) atau muzakki dengan gangguan penglihatan ringan mungkin kesulitan membaca teks streaming yang kecil atau cepat. Diperlukan fitur pembaca teks (TTS) yang hangat dan pengaturan ukuran font yang intuitif untuk menjamin inklusivitas layanan ZIS.

### Solution

Implementasi **Accessibility Suite** yang mencakup integrasi Web Speech API (dengan prioritas suara Bahasa Indonesia) dan sistem Font Scaling dinamis via CSS Variables. Fitur ini memungkinkan muzakki mendengar respon bot per gelembung chat dan mengubah ukuran teks seluruh antarmuka secara instan.

### Scope

**In Scope:**
- Integrasi Web Speech API (suara `id-ID`) dengan kontrol kecepatan (slow, normal, fast).
- Implementasi Font Scaling: Normal (16px), Large (20px), Extra Large (24px).
- Pembuatan `AccessibilityProvider` untuk mengelola state aksesibilitas secara global.
- Penambahan tombol Audio per gelembung chat asisten dengan **Visual Wave Indicator**.
- Tombol kontrol aksesibilitas di Header Chat.
- Mekanisme penghentian audio otomatis saat audio baru dimulai.

**Out of Scope:**
- Integrasi Cloud TTS berbayar (Google/Azure).
- Navigasi pembaca layar (Screen Reader) kustom yang kompleks (mengandalkan standar ARIA).

## Context for Development

### Codebase Patterns

- **CSS-Driven Scaling:** Seluruh komponen UI menggunakan unit `rem` atau merujuk ke variabel `--chat-font-size` untuk responsivitas font.
- **Provider Pattern:** State aksesibilitas disinkronkan ke seluruh aplikasi melalui context untuk performa optimal.
- **Adapter Logic:** Logika TTS dibungkus dalam adapter agar mudah diganti ke provider eksternal di masa depan.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/app/globals.css` | Penambahan root variables untuk font scaling. |
| `src/components/chat/chat-bubble.tsx` | Target integrasi tombol audio. |
| `src/components/chat/chat-header.tsx` | Target integrasi kontrol font size. |

### Technical Decisions

- **Web Speech API:** Dipilih karena bebas biaya dan memiliki latensi nol (diproses di perangkat user).
- **Session Persistence:** State aksesibilitas disimpan di `localStorage` agar preferensi Ibu Aminah tetap terjaga saat ia kembali berkonsultasi.
- **Visual Feedback:** Ikon gelombang suara (Framer Motion) memberikan kepastian bahwa bot sedang 'berbicara'.

## Implementation Plan

### Tasks

- [ ] Task 1: Setup Accessibility Context & Provider
  - File: `src/components/providers/accessibility-provider.tsx`
  - Action: Buat state `fontSize` dan `ttsRate`. Simpan preferensi ke `localStorage`.
- [ ] Task 2: Implementasi Font Scaling CSS
  - File: `src/app/globals.css`
  - Action: Hubungkan variabel `--chat-font-size` ke elemen-elemen teks utama di dalam chat window.
- [ ] Task 3: Core TTS Utility (Web Speech Adapter)
  - File: `src/lib/security/tts-adapter.ts` (atau folder lib/ui)
  - Action: Implementasi fungsi `speak(text, rate)` dengan filter suara `id-ID`. Tambahkan fungsi `stop()`.
- [ ] Task 4: UI Audio Control & Wave Indicator
  - File: `src/components/chat/chat-bubble.tsx`
  - Action: Tambahkan tombol ikon speaker. Buat animasi `Waveform` sederhana menggunakan Framer Motion yang hanya muncul saat audio aktif.
- [ ] Task 5: Header Accessibility Menu
  - File: `src/components/chat/chat-header.tsx`
  - Action: Tambahkan dropdown atau toggle menu untuk memilih ukuran font dan kecepatan suara.
- [ ] Task 6: Audio Lifecycle Handling
  - File: `src/hooks/use-accessibility.ts`
  - Action: Pastikan audio berhenti saat user menutup tab atau me-refresh, serta menangani antrean audio agar tidak tumpang tindih.

### Acceptance Criteria

- [ ] AC 1: Given a bot response, when clicking the speaker icon, then the text is read aloud in a natural Indonesian accent.
- [ ] AC 2: Given the font control in header, when selecting "Extra Large", then all chat text increases to 24px without breaking the layout.
- [ ] AC 3: Given an audio is playing, when clicking another speaker icon, then the first audio stops immediately and the new one starts.
- [ ] AC 4: Given the speech rate is set to "Slow", when playing audio, then the ustadz voice reads noticeably slower for better comprehension.
- [ ] AC 5: Given a page refresh, when the page reloads, then the previously selected font size is automatically applied.

## Additional Context

### Dependencies
- Framer Motion
- Lucide React

### Notes
- Pastikan Ibu Aminah tidak perlu melakukan konfigurasi teknis; ikon harus cukup deskriptif.
- Suara `id-ID` mungkin tidak tersedia di semua browser; berikan fallback visual atau pesan jika suara lokal tidak ditemukan.
