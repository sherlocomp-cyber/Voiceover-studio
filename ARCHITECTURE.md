# ARCHITECTURE

Status: DRAFT. Arsitektur final ditentukan di PHASE 4 setelah riset dan POC TTS.

## Rencana modul (dari master prompt)
Pisahkan: UI, state management, TTS engine (provider: Browser, Cloud, Local), audio engine, audio export, project storage (IndexedDB), file management, settings, utilities.

## Batasan yang sudah pasti
- Hosting: GitHub Pages (hanya statis). Provider TTS yang butuh API key harus lewat backend/serverless terpisah; tidak ada secret di frontend.
- Aplikasi harus tetap terbuka bila backend belum dikonfigurasi, dengan pesan error jelas.
- Audio gabungan lewat decode, mix, encode (bukan menyambung byte MP3).
- Media besar di IndexedDB, bukan localStorage.

## Belum diputuskan
State management, MP3 encoder, library drag and drop, strategi rendering video (lihat docs/VIDEO_COMPOSER_SPEC.md), dan provider TTS untuk ekspor.

## Yang sudah ada di kode (sesi 8, 2026-12-14)
- `src/tts/types.ts`: antarmuka `TtsEngine` netral-provider (listVoices, speak/pause/resume/stop, `capabilities.exportAudio`, `synthesize?()` opsional untuk mesin yang bisa menghasilkan Blob).
- `src/tts/webSpeechEngine.ts`: satu implementasi (Web Speech API, preview saja, tanpa synthesize).
- `src/App.tsx` hanya bergantung pada `TtsEngine`, bukan pada API browser langsung.
- Mesin Cloud/Lokal belum ada; ditambah setelah provider diputuskan dari hasil POC. Struktur folder lain belum ditentukan.
- `tsc --noEmit` lolos di sandbox; belum dijalankan di browser.
