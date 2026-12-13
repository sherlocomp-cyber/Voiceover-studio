# HANDOFF — Voiceover Studio

Sumber utama kondisi proyek. Baca file ini sampai selesai sebelum melanjutkan.

## Ringkasan
- Nama: Voiceover Studio (Professional Educational Text-to-Speech & Audio Production Studio)
- Tujuan: ubah teks jadi narasi suara dan MP3 valid untuk video edukasi
- Repository: https://github.com/sherlocomp-cyber/Voiceover-studio
- Target URL: https://sherlocomp-cyber.github.io/Voiceover-studio/
- Master prompt lengkap (13 bagian, PHASE 0-14) berasal dari pemilik proyek; ringkasan aturan ada di bawah.

## Status
- Tahap terakhir selesai: PHASE 0 (sebagian) — lihat PROJECT_STATUS.md
- Tahap berikutnya: selesaikan PHASE 0 (dokumen pendukung), lalu PHASE 1 (Skill Audit)
- Commit terakhir: lihat `git log` (jangan dipercaya dari dokumen ini)

## Teknologi awal (sementara, belum final)
Vite + React 18 + TypeScript. Keputusan final di TECHNOLOGY_DECISIONS.md setelah PHASE 2-4 (riset TTS, POC).
`base` Vite = `/Voiceover-studio/` untuk GitHub Pages.

## Struktur file saat ini
- package.json, vite.config.ts, tsconfig.json, index.html
- src/main.tsx, src/App.tsx (placeholder), src/styles.css
- .github/workflows/deploy.yml (deploy Pages via Actions)
- HANDOFF.md, PROJECT_STATUS.md, TODO.md, DEVELOPMENT_LOG.md

## Fitur yang sudah bekerja
Belum ada. Hanya halaman placeholder.

## Hasil pengujian
- `npm install` + `npm run build` berhasil di lingkungan sandbox Claude (satu kali, PHASE 0).
- Deployment GitHub Pages BELUM diverifikasi. Pemilik harus mengaktifkan Settings > Pages > Source: GitHub Actions.
- package-lock.json belum ada (workflow memakai `npm install`).

## Provider TTS / backend / env vars
Belum ditentukan. Belum ada backend. Tidak ada API key.

## Skills digunakan
Belum diaudit (PHASE 1).

## Cara menjalankan
`npm install` lalu `npm run dev`. Build: `npm run build`.

## Batasan akses saat sesi pertama
Claude hanya punya tool baca/tulis file per-file ke repo (put_file/get_file), tanpa git CLI, branch, PR, atau akses cek Actions. Jadi tidak bisa memverifikasi hasil workflow.

## Aturan utama dari pemilik (ringkas)
- Kerjakan bertahap; update HANDOFF/PROJECT_STATUS/TODO/DEVELOPMENT_LOG tiap akhir tahap.
- Jangan klaim sesuatu selesai/teruji/ter-push jika belum benar-benar.
- Jangan buat fitur palsu (ekspor MP3 palsu, kontrol yang tak didukung provider).
- Jangan taruh API key di frontend; jangan gabung byte MP3 sembarangan.
- Instruksi lanjut dari pemilik: "LANJUTKAN DARI HANDOFF.md" — baca HANDOFF, PROJECT_STATUS, TODO, DEVELOPMENT_LOG, verifikasi kode vs dokumen, lanjutkan tugas berikutnya tanpa bertanya konteks.
