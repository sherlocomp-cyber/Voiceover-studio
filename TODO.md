# TODO

## Critical
- [ ] Push perubahan lokal (dokumen PHASE 0-1) lewat PowerShell. Selesai bila `git log origin/main` memuat commit-nya.
- [ ] Aktifkan GitHub Pages (Settings > Pages > Source: GitHub Actions) dan pastikan workflow deploy hijau. Selesai bila URL publik terbuka.

## High
- [ ] PHASE 2: sisa butir riset: SSML id-ID Azure, daftar suara id-ID Google non-Chirp, CORS dari browser (hanya bisa dijawab lewat uji POC), risiko ToS Edge Read Aloud sudah dicatat. Lisensi Piper SUDAH terjawab (sesi 9). Selesai bila semua butir "BELUM diverifikasi" di TTS_RESEARCH.md terjawab.
- [ ] Pemilik: jalankan poc/tts-poc.html (klik dua kali di Chrome/Edge), dengarkan suara Indonesia Web Speech, lalu isi tabel di TTS_POC_RESULTS.md. Azure/Google hanya jika sudah punya akun (opsional).
- [ ] Alat uji Piper SUDAH ADA (poc/piper-poc.html, sesi 5, belum dijalankan). Pemilik: jalankan lewat `npm run dev`, buka /poc/piper-poc.html, catat hasil/error di TTS_POC_RESULTS.md, termasuk apakah suaranya perempuan atau laki-laki. Lisensi dataset: TERKONFIRMASI CC BY-NC-SA 4.0 dari repo asli s-sakti/data_indsp_news_tts (sesi 9), jadi hanya untuk uji pribadi, tidak dibundel atau komersial.
- [ ] Buat package-lock.json (jalankan `npm install` lokal, commit) dan ganti workflow ke `npm ci`.

## Medium
- [ ] PHASE 4: arsitektur final, struktur folder, audio pipeline.

## Low
- [x] README.md untuk pengguna (dibuat sesi 8, 2026-12-14).
