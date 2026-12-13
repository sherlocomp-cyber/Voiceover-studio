# TODO

## Critical
- [ ] Push perubahan lokal (dokumen PHASE 0-1) lewat PowerShell. Selesai bila `git log origin/main` memuat commit-nya.
- [ ] Aktifkan GitHub Pages (Settings > Pages > Source: GitHub Actions) dan pastikan workflow deploy hijau. Selesai bila URL publik terbuka.

## High
- [ ] PHASE 2: riset Edge Read Aloud (risiko ToS jalur tidak resmi) dan verifikasi dokumentasi resmi: SSML id-ID Azure, daftar suara id-ID Google, CORS dari browser, lisensi suara Piper. Selesai bila semua butir "BELUM diverifikasi" di TTS_RESEARCH.md terjawab.
- [ ] Pemilik: jalankan poc/tts-poc.html (klik dua kali di Chrome/Edge), dengarkan suara Indonesia Web Speech, lalu isi tabel di TTS_POC_RESULTS.md. Azure/Google hanya jika sudah punya akun (opsional).
- [ ] Buat alat uji Piper lokal (WASM/ONNX di browser atau skrip CLI) dan konfirmasi lisensi dataset id_ID news_tts + implikasi GPL piper/espeak-ng. Selesai bila hasil tercatat di TTS_POC_RESULTS.md.
- [ ] Buat package-lock.json (jalankan `npm install` lokal, commit) dan ganti workflow ke `npm ci`.

## Medium
- [ ] PHASE 4: arsitektur final, struktur folder, audio pipeline.

## Low
- [ ] README.md untuk pengguna.
