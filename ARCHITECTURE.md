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
State management, struktur folder src/, MP3 encoder, library drag and drop, strategi rendering video (lihat docs/VIDEO_COMPOSER_SPEC.md).
