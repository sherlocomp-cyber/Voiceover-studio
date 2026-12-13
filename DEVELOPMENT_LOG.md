# DEVELOPMENT LOG

## Sesi 1 — 2026-12-14 — PHASE 0 (sebagian)
- Pekerjaan: verifikasi repo kosong (GitHub API: "This repository is empty"); scaffold Vite + React + TS; workflow GitHub Pages; dokumen handoff dasar.
- File dibuat: package.json, vite.config.ts, tsconfig.json, index.html, src/main.tsx, src/App.tsx, src/styles.css, .gitignore, .github/workflows/deploy.yml, HANDOFF.md, PROJECT_STATUS.md, TODO.md, DEVELOPMENT_LOG.md.
- Pengujian: `npm install` dan `npm run build` sukses di sandbox. Deployment Pages belum diuji.
- Masalah: tidak ada git CLI/branch/PR dari sisi Claude, hanya put_file per file; belum ada package-lock.json.
- Commit: satu commit per file via put_file (lihat git log).
- Langkah berikutnya: selesaikan dokumen pendukung PHASE 0, cek workflow Pages, lalu PHASE 1.

## Sesi 2 — 2026-12-14 — PHASE 0 selesai, PHASE 1 awal
- Konteks: pengembangan pindah ke folder lokal C:\Users\Administrator\Documents\GitHub\Voiceover-studio (Claude edit lewat tool Filesystem); push dilakukan pemilik via PowerShell.
- Audit: isi folder lokal sinkron dengan repo; permintaan fitur AI Video Composer disimpan di docs/VIDEO_COMPOSER_SPEC.md (belum diimplementasi).
- File dibuat: CHANGELOG.md, ARCHITECTURE.md, TECHNOLOGY_DECISIONS.md, TESTING.md, DEPLOYMENT.md, SKILLS_AUDIT.md, TTS_RESEARCH.md, TTS_POC_RESULTS.md. File diubah: PROJECT_STATUS.md, TODO.md, HANDOFF.md, DEVELOPMENT_LOG.md.
- Pengujian: tidak ada yang baru dijalankan (hanya dokumen).
- Commit: BELUM; perubahan sesi ini masih lokal sampai pemilik push.
- Langkah berikutnya: push, aktifkan Pages, lanjut PHASE 1 (baca SKILL.md) dan PHASE 2 (riset TTS).

## Sesi 3 — 2026-12-14 — PHASE 1 selesai, PHASE 2 berjalan
- Pekerjaan: baca SKILL.md frontend-design, ui-ux-pro-max, verification-before-completion; riset web TTS (Azure, Google, Web Speech API, Piper).
- File diubah: SKILLS_AUDIT.md, TTS_RESEARCH.md (diisi temuan bersumber), PROJECT_STATUS.md, TODO.md, HANDOFF.md, DEVELOPMENT_LOG.md.
- Pengujian: tidak ada uji suara/MP3 (itu PHASE 3). Hanya riset dokumen.
- Masalah: banyak detail belum terverifikasi (SSML id-ID, CORS, daftar suara Google id-ID, lisensi Piper, Edge Read Aloud tidak diriset).
- Commit: BELUM (menunggu push pemilik, termasuk perubahan sesi 2).
- Langkah berikutnya: tutup butir terbuka riset, minta keputusan akun provider dari pemilik, PHASE 3 POC.

## Sesi 4 — 2026-12-14 — PHASE 3 dimulai (alat uji)
- Konteks: pemilik minta pilihan sebisa mungkin gratis.
- Pekerjaan: buat poc/tts-poc.html (Web Speech + Azure BYOK + Google BYOK, validasi MP3 dan CORS); perbarui TTS_POC_RESULTS.md, TTS_RESEARCH.md, TODO.md.
- Pengujian: `node --check` skrip POC OK; semua id elemen cocok. TIDAK dijalankan di browser; tidak ada uji suara.
- Masalah: lisensi dataset suara Piper id_ID dan implikasi GPL belum terkonfirmasi; belum ada alat uji Piper.
- Commit: BELUM.
- Langkah berikutnya: pemilik menjalankan POC dan mengisi tabel; Claude membuat alat uji Piper.
