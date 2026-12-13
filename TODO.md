# TODO

## Critical
- [ ] Push perubahan lokal (dokumen PHASE 0-1) lewat PowerShell. Selesai bila `git log origin/main` memuat commit-nya.
- [ ] Aktifkan GitHub Pages (Settings > Pages > Source: GitHub Actions) dan pastikan workflow deploy hijau. Selesai bila URL publik terbuka.

## High
- [ ] PHASE 2: riset Edge Read Aloud (risiko ToS jalur tidak resmi) dan verifikasi dokumentasi resmi: SSML id-ID Azure, daftar suara id-ID Google, CORS dari browser, lisensi suara Piper. Selesai bila semua butir "BELUM diverifikasi" di TTS_RESEARCH.md terjawab.
- [ ] Pemilik: jalankan poc/tts-poc.html (klik dua kali di Chrome/Edge), dengarkan suara Indonesia Web Speech, lalu isi tabel di TTS_POC_RESULTS.md. Azure/Google hanya jika sudah punya akun (opsional).
- [ ] Alat uji Piper SUDAH ADA (poc/piper-poc.html, sesi 5, belum dijalankan). Pemilik: jalankan lewat `npm run dev`, buka /poc/piper-poc.html, catat hasil/error di TTS_POC_RESULTS.md. Lisensi dataset: tercatat CC-BY-NC-SA 4.0 di agregator SEACrowd; masih perlu dicek di repo asli s-sakti/data_indsp_news_tts.
- [ ] Buat package-lock.json (jalankan `npm install` lokal, commit) dan ganti workflow ke `npm ci`.

## Medium
- [ ] PHASE 4: arsitektur final, struktur folder, audio pipeline.

## Low
- [x] README.md untuk pengguna (dibuat sesi 8, 2026-12-14).
