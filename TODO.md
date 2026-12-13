# TODO

## Critical
- [ ] Push perubahan lokal (dokumen PHASE 0-1) lewat PowerShell. Selesai bila `git log origin/main` memuat commit-nya.
- [ ] Aktifkan GitHub Pages (Settings > Pages > Source: GitHub Actions) dan pastikan workflow deploy hijau. Selesai bila URL publik terbuka.

## High
- [ ] PHASE 1: baca SKILL.md skill prioritas, cari skill TTS/audio/FFmpeg/GitHub Pages, perbarui SKILLS_AUDIT.md.
- [ ] PHASE 2-3: riset dan uji TTS Indonesia (Web Speech API, Azure, Google, lokal), uji MP3 nyata. Selesai bila TTS_RESEARCH.md dan TTS_POC_RESULTS.md berisi hasil uji nyata.
- [ ] Buat package-lock.json (jalankan `npm install` lokal, commit) dan ganti workflow ke `npm ci`.

## Medium
- [ ] PHASE 4: arsitektur final, struktur folder, audio pipeline.

## Low
- [ ] README.md untuk pengguna.
