# Voiceover Studio

Studio teks-ke-suara untuk materi edukasi. **Status: tahap awal (PHASE 3, uji TTS).**

## Yang sudah ada
- Halaman preview "Baca dengan suara Edge": membaca teks lewat `SpeechSynthesis`. Di Microsoft Edge tersedia suara online "Natural" (mis. Gadis/Ardi untuk Indonesia). Hanya preview, belum bisa menyimpan MP3/WAV.
- Alat uji TTS (belum ada hasil uji): `poc/tts-poc.html` (Web Speech, Azure, Google dengan kunci sendiri) dan `poc/piper-poc.html` (Piper lokal, menghasilkan WAV).

## Belum ada
Ekspor audio, editor scene, penyimpanan proyek, pembuat video. Lihat `PROJECT_STATUS.md` dan `TODO.md`.

## Menjalankan
```
npm install
npm run dev
```
Buka alamat yang ditampilkan Vite di Microsoft Edge. Untuk `poc/piper-poc.html`, buka lewat server dev (bukan klik dua kali).

Build: `npm run build`. Deploy lewat GitHub Pages (workflow di `.github/workflows/deploy.yml`).

## Catatan lisensi
Suara Piper Indonesia (`id_ID-news_tts`) bersumber dari dataset yang tercatat CC-BY-NC-SA 4.0 (non-komersial); jangan dibundel. Detail di `TTS_RESEARCH.md`.

## Dokumen proyek
`HANDOFF.md` (mulai dari sini), `PROJECT_STATUS.md`, `TODO.md`, `DEVELOPMENT_LOG.md`, `TTS_RESEARCH.md`, `TTS_POC_RESULTS.md`.
