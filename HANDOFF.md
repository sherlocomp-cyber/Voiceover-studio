# HANDOFF — Voiceover Studio

Sumber utama kondisi proyek. Baca file ini sampai selesai sebelum melanjutkan.

## Ringkasan
- Nama: Voiceover Studio (Professional Educational Text-to-Speech & Audio Production Studio)
- Tujuan: ubah teks jadi narasi suara dan MP3 valid untuk video edukasi; target lanjutan: produksi video end-to-end sampai MP4 (lihat docs/VIDEO_COMPOSER_SPEC.md)
- Repository: https://github.com/sherlocomp-cyber/Voiceover-studio
- Target URL: https://sherlocomp-cyber.github.io/Voiceover-studio/
- Master prompt lengkap (PHASE 0-14) berasal dari pemilik; ringkasan aturan ada di bawah.

## Status (audit 2026-12-14)
- Kondisi kode: scaffold PHASE 0 + satu fitur PREVIEW: src/App.tsx membaca teks lewat antarmuka `TtsEngine` (src/tts/types.ts) dengan satu implementasi Web Speech (src/tts/webSpeechEngine.ts); di Microsoft Edge memakai suara online "Natural" Indonesia jika terdeteksi. Fitur: daftar suara, kecepatan, nada, jeda/lanjut/berhenti, dibaca per kalimat, tombol "Muat ulang suara" (`refreshVoices`, sesi 10). Sesi 12: mode 3 bahasa (Arab, Inggris, Indonesia) dengan pergantian suara otomatis: src/tts/langDetect.ts (deteksi per bagian + penanda manual [ar]/[en]/[id]), pemilih suara per bahasa, kotak hasil deteksi, mode "Paksa semua"; mesin menerima daftar potongan (`SpeakSegment`). Deteksi berbasis aturan sederhana (huruf Arab = Arab; Latin dinilai Inggris/Indonesia dari kata umum; seri mengikuti bahasa sebelumnya), diuji pada 5 contoh kalimat di sandbox, BELUM diuji pada teks nyata luas maupun dengan suara nyata di Edge. Sesi 13: angka bertitik (1.000, 87.5, 07.30) tidak lagi terpotong; singkatan bertitik (dr., Prof., H., hal./No. + angka, dll. di tengah kalimat) juga tidak lagi terpotong (sesi 14); singkatan di luar daftar itu masih terpotong. LAPORAN PEMILIK (sesi 10): di Edge suara Natural hanya muncul/bisa dipakai setelah Read Aloud Edge diklik dulu; pemanasan otomatis (ucapan senyap + pemantauan daftar) baru ditambahkan dan BELUM teruji di Edge. Belum ada ekspor audio, editor, scene, penyimpanan, scriptwriter, scene planner, atau video. `tsc --noEmit` lolos di sandbox (sesi 10).
- Tahap terakhir selesai: PHASE 0 dan PHASE 1 (COMPLETED, belum VERIFIED); PHASE 2 IN PROGRESS; PHASE 3 IN PROGRESS (alat uji poc/tts-poc.html dan poc/piper-poc.html ada, belum dijalankan siapa pun)
- KEPUTUSAN (sesi 15, menggantikan "jangan memilih provider"): Edge (Web Speech) utama, Google Cloud TTS opsional untuk unduh MP3 (src/tts/googleTts.ts, src/GooglePanel.tsx, kunci milik pengguna di memori saja). Diuji hanya dengan API tiruan; BELUM dengan Google asli.
- Prioritas pemilik: sebisa mungkin gratis (lihat TTS_RESEARCH.md bagian kandidat arsitektur).
- Tahap berikutnya: pemilik menjalankan kedua POC (tts-poc.html, piper-poc.html via `npm run dev`) dan mengisi TTS_POC_RESULTS.md; Claude menutup butir terbuka PHASE 2 yang tersisa (CORS Azure/Google hanya bisa dijawab lewat uji POC, daftar suara Google id-ID non-Chirp, SSML id-ID). Jangan memilih provider sebelum tabel terisi.
- Piper id_ID: lisensi dataset sumber TERKONFIRMASI CC BY-NC-SA 4.0 (non-komersial) dari repo asli s-sakti/data_indsp_news_tts (sesi 9); jangan dibundel atau dipakai komersial. Dataset direkam satu pembicara perempuan (catatan lama 'laki-laki' dikoreksi; suara model Piper harus didengar langsung). Piper menghasilkan WAV, bukan MP3.
- Temuan kunci sementara: SpeechSynthesis tidak bisa menghasilkan file (hanya preview); Azure punya id-ID Gadis/Ardi (0,5 juta karakter gratis/bulan); Google TTS output MP3 dengan kuota gratis; Piper punya suara Indonesia lokal (lisensi perlu dicek). Cloud butuh kunci API, jadi butuh backend atau kunci milik pengguna (belum diputuskan).
- Alur kerja: Claude mengedit folder lokal C:\Users\Administrator\Documents\GitHub\Voiceover-studio; pemilik yang commit dan push via PowerShell. Perubahan sesi 2 sudah di-push; sesi 3 dan 4 di-push lewat GitHub Desktop (cek `git log` untuk memastikan).
- Commit terakhir: lihat `git log` (jangan dipercaya dari dokumen ini)

## Fitur tambahan: AI Video Composer & MP4 Export
Spec di docs/VIDEO_COMPOSER_SPEC.md (PHASE M-V). Status: NOT STARTED. Fitur ini bergantung pada fondasi yang belum ada (scene editor, TTS, IndexedDB, AI scriptwriter/scene planner/Flow prompt generator). Jangan mulai sebelum dependensi ada. Keputusan terbuka: provider LLM/backend untuk fitur AI, strategi rendering (FFmpeg WASM vs backend). Status per komponen: video import, timeline, mixing, subtitle, rendering = semua NOT STARTED; tidak ada pengujian.

## Teknologi awal (sementara, belum final)
Vite + React 18 + TypeScript. Keputusan final di TECHNOLOGY_DECISIONS.md setelah PHASE 2-4.
`base` Vite = `/Voiceover-studio/` untuk GitHub Pages.

## Struktur file saat ini
- package.json, vite.config.ts, tsconfig.json, index.html
- src/main.tsx, src/App.tsx (placeholder), src/styles.css
- .github/workflows/deploy.yml (deploy Pages via Actions)
- HANDOFF.md, PROJECT_STATUS.md, TODO.md, DEVELOPMENT_LOG.md, CHANGELOG.md, ARCHITECTURE.md, TECHNOLOGY_DECISIONS.md, TESTING.md, DEPLOYMENT.md, SKILLS_AUDIT.md, TTS_RESEARCH.md, TTS_POC_RESULTS.md
- docs/VIDEO_COMPOSER_SPEC.md

## Fitur yang sudah bekerja
Belum ada. Hanya halaman placeholder.

## Hasil pengujian
- `npm install` + `npm run build` berhasil di sandbox Claude (satu kali, PHASE 0).
- Deployment GitHub Pages BELUM diverifikasi. Pemilik harus mengaktifkan Settings > Pages > Source: GitHub Actions.
- package-lock.json belum ada (workflow memakai `npm install`).

## Provider TTS / backend / env vars
Belum ditentukan. Belum ada backend. Tidak ada API key.

## Skills digunakan
Belum diaudit (PHASE 1).

## Cara menjalankan
`npm install` lalu `npm run dev`. Build: `npm run build`.

## Batasan akses Claude
Hanya tool baca/tulis file per-file ke repo (put_file/get_file), tanpa git CLI, branch, PR, atau cek Actions.

## Aturan utama dari pemilik (ringkas)
- Kerjakan bertahap; update HANDOFF/PROJECT_STATUS/TODO/DEVELOPMENT_LOG tiap akhir tahap.
- Jangan klaim sesuatu selesai/teruji/ter-push jika belum benar-benar.
- Jangan buat fitur palsu (MP3/MP4 palsu, kontrol yang tak didukung).
- Jangan taruh API key di frontend; jangan gabung byte MP3 sembarangan.
- Instruksi lanjut: "LANJUTKAN DARI HANDOFF.md" — baca HANDOFF, PROJECT_STATUS, TODO, DEVELOPMENT_LOG, verifikasi kode vs dokumen, lanjutkan tugas berikutnya tanpa bertanya konteks.
