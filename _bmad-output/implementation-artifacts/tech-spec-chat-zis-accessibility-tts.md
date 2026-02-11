---
title: 'Chat-ZIS Accessibility & TTS Suite'
slug: 'chat-zis-accessibility-tts'
created: '2026-01-30'
status: 'done'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 15', 'Web Speech API', 'React Context', 'Tailwind CSS', 'Framer Motion', 'Shadcn UI']
files_to_modify: ['src/app/globals.css', 'src/components/chat/chat-bubble.tsx', 'src/components/chat/chat-header.tsx', 'src/components/providers/accessibility-provider.tsx', 'src/hooks/use-accessibility.ts', 'src/lib/ui/tts-adapter.ts']
code_patterns: ['Web Speech Synthesis Adapter', 'Dynamic CSS Variable Injection', 'Audio Visualizer Component', 'Audio Lifecycle Management', 'Safe Autoplay Handling']
test_patterns: ['TTS language filtering tests', 'Font scaling layout stress tests', 'Overflow validation on mobile']
---

# Tech-Spec: Chat-ZIS Accessibility & TTS Suite

**Created:** 2026-01-30

## Overview

### Problem Statement

Muzakki senior (Ibu Aminah) atau muzakki dengan gangguan penglihatan ringan sering kesulitan membaca teks streaming yang kecil atau terlalu cepat. Diperlukan fitur pembaca teks (TTS) yang hangat dan pengaturan ukuran font yang intuitif untuk menjamin inklusivitas layanan ZIS sesuai standar WCAG 2.1 AA.

### Solution

Implementasi **Accessibility Suite** yang mencakup integrasi Web Speech API (prioritas suara `id-ID`) dan sistem Font Scaling dinamis via CSS Variables. Fitur ini memungkinkan muzakki mendengar respon bot per gelembung chat dengan animasi gelombang suara (visual feedback) dan mengubah ukuran teks seluruh antarmuka secara instan melalui menu di header.

### Scope

**In Scope:**
- Integrasi Web Speech API (suara Bahasa Indonesia) dengan kontrol kecepatan (0.8x, 1.0x, 1.2x).
- Implementasi Font Scaling: Normal (16px), Besar (20px), Sangat Besar (24px).
- Penambahan kontrol Audio per gelembung asisten dengan icon dinamis (Play/Stop).
- **Visual Wave Indicator** (Emerald pulsing animation) saat audio aktif.
- Menu Aksesibilitas di Header menggunakan Shadcn Dropdown.
- Mekanisme penghentian audio otomatis (singleton audio player).
- Persistensi preferensi di `localStorage`.

**Out of Scope:**
- Navigasi keyboard kustom di luar standar Radix/Shadcn.

## Context for Development

### Codebase Patterns

- **CSS-Driven Scaling:** Menggunakan variabel `--chat-font-size` untuk mengontrol ukuran teks secara global tanpa re-render komponen berat.
- **Singleton TTS Adapter:** Menjamin hanya ada satu suara ustadz yang berbicara pada satu waktu.
- **Privacy-Aware Audio:** Teks yang dibacakan adalah teks yang sudah melalui proses Unmasking di sisi klien.

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/app/globals.css` | Penyiapan root variables. |
| `src/components/chat/chat-bubble.tsx` | Integrasi tombol speaker per pesan. |
| `src/components/chat/chat-header.tsx` | Penambahan menu Dropdown aksesibilitas. |

### Technical Decisions

- **Autoplay Guard:** TTS tidak akan dipicu secara otomatis; wajib melalui interaksi klik user pertama kali sesuai kebijakan browser.
- **Layout Integrity:** Menggunakan unit `rem` dan `padding` fleksibel agar gelembung chat tidak terpotong saat font diperbesar maksimal.
- **Emerald Theme:** Animasi gelombang suara menggunakan `emerald-600` untuk konsistensi visual.

## Implementation Plan

### Tasks

- [ ] Task 1: Setup Accessibility Context & Storage
  - File: `src/components/providers/accessibility-provider.tsx`, `src/hooks/use-accessibility.ts`
  - Action: Buat state `fontSize` (16/20/24) dan `speechRate`. Simpan ke `localStorage` dengan try-catch.
- [ ] Task 2: Implementasi Font Scaling di CSS
  - File: `src/app/globals.css`
  - Action: Definisikan `--chat-font-size` dan terapkan pada selector `.chat-text`. Pastikan bubble container menggunakan `min-h` yang adaptif.
- [ ] Task 3: Core TTS Utility (id-ID Priority)
  - File: `src/lib/ui/tts-adapter.ts`
  - Action: Implementasi Singleton `speak(text, rate)` dengan filter `window.speechSynthesis.getVoices()`. Prioritaskan suara Indonesia.
- [ ] Task 4: UI Audio Control & Wave Animation
  - File: `src/components/chat/chat-bubble.tsx`
  - Action: Tambahkan tombol `Volume2` / `VolumeX`. Buat komponen `Waveform` sederhana dengan Framer Motion (3-4 bars pulsing).
- [ ] Task 5: Header Accessibility Dropdown
  - File: `src/components/chat/chat-header.tsx`
  - Action: Gunakan Shadcn DropdownMenu. Masukkan opsi: "Ukuran Teks" dan "Kecepatan Suara".
- [ ] Task 6: Testing & Mobile Layout Audit
  - Action: Verifikasi tidak ada elemen UI yang "balapan" atau tumpang tindih saat font diset ke 24px di layar 320px.

### Acceptance Criteria

- [ ] AC 1: Given a bot message, when clicking the speaker icon, then the text is read in Indonesian and a pulsing wave animation appears.
- [ ] AC 2: Given the audio is playing, when clicking the same icon (now a stop icon), then the audio stops and animation disappears.
- [ ] AC 3: Given the font size is set to "Sangat Besar", when viewing the chat, then all messages are displayed in 24px and containers resize gracefully.
- [ ] AC 4: Given a private browsing session, when preferences are changed, then the app functions correctly without crashing due to storage access.
- [ ] AC 5: Given a speech rate of "Slow", when playing audio, then the bot reads the dalil at a noticeably slower, clearer pace.

## Additional Context

### Dependencies
- `framer-motion`
- `lucide-react`
- `@radix-ui/react-dropdown-menu`

### Notes
- Pastikan Ibu Aminah bisa melihat ikon "A+" dan "Speaker" dengan kontras yang cukup tinggi.
- Logika unmasking harus selesai sebelum teks dikirim ke `speak()`.
