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

## Sesi 5 — 2026-12-14 — PHASE 3 lanjut (alat uji Piper)
- Pekerjaan: baca HANDOFF/PROJECT_STATUS/TODO/DEVELOPMENT_LOG dan verifikasi kode vs dokumen (sinkron: src hanya placeholder). Buat poc/piper-poc.html memakai @mintplex-labs/piper-tts-web 1.0.4 (dimuat dari esm.sh). Riset: lisensi dataset INDspeech_NEWS_TTS tercatat CC-BY-NC-SA 4.0 di SEACrowd; suara HD id-ID Azure (Gadis/Ardi DragonHD) berstatus Preview.
- File dibuat: poc/piper-poc.html. File diubah: TTS_POC_RESULTS.md, TTS_RESEARCH.md, TODO.md, PROJECT_STATUS.md, HANDOFF.md, DEVELOPMENT_LOG.md.
- Pengujian: `node --check` pada skrip POC OK dan semua id elemen cocok. TIDAK dijalankan di browser; pemuatan dari esm.sh, unduhan model, dan sintesis belum teruji.
- Masalah: lisensi hanya dari agregator (belum dari repo asli s-sakti/data_indsp_news_tts); CORS Azure/Google dan SSML id-ID masih terbuka; Piper hanya menghasilkan WAV.
- Commit: BELUM (menunggu push pemilik).
- Langkah berikutnya: pemilik jalankan kedua POC dan isi tabel; Claude tutup butir riset sisa.

## Sesi 6 — 2026-12-14 — Preview suara Edge di aplikasi
- Permintaan pemilik: saat dibuka di Microsoft Edge dengan fitur Read Aloud/suara Edge, aplikasi bisa memakai TTS Edge.
- Pekerjaan: src/App.tsx diganti dengan panel "Baca dengan suara Edge" berbasis SpeechSynthesis (jalur resmi, bukan protokol tidak resmi): deteksi Edge (`Edg/`), daftar suara Indonesia dengan suara "Online/Natural" di atas, opsi tampilkan semua bahasa (Arab), kecepatan, nada, bacakan/jeda/berhenti, pembacaan per kalimat. styles.css diperbarui.
- Batas: hanya PREVIEW. Browser tidak memberi file audio, jadi tidak bisa ekspor MP3/WAV. Fitur Read Aloud bawaan Edge sendiri (Ctrl+Shift+U) tidak bisa dikendalikan dari halaman web; yang dipakai adalah suara yang sama lewat API SpeechSynthesis.
- Pengujian: `tsc --noEmit` lolos di sandbox Claude. BELUM dijalankan di Edge; belum diverifikasi apakah suara Gadis/Ardi Online (Natural) muncul di perangkat pemilik.
- Commit: BELUM.
- Langkah berikutnya: pemilik jalankan `npm run dev` di Edge, cek suara muncul, laporkan hasilnya.

## Sesi 7 — 2026-12-14 — Riset PHASE 2 (sisa butir)
- Pekerjaan: cek lisensi dataset Piper id_ID (tetap CC-BY-NC-SA 4.0 di NusaCrowd/SEACrowd; repo asli belum terbaca); cek Google Cloud TTS: Chirp 3 HD mendukung id-ID dan ar-XA, MP3 hanya di metode batch.
- File diubah: TTS_RESEARCH.md, DEVELOPMENT_LOG.md.
- Pengujian: tidak ada (riset dokumen).
- Masih terbuka: CORS Azure/Google dari browser, SSML id-ID, suara Standard/WaveNet id-ID Google, package-lock.json + `npm ci`.
- Commit: BELUM.

## Sesi 8 — 2026-12-14 — README dan lapisan TTS netral-provider
- Pekerjaan: README.md dibuat; src/tts/types.ts (antarmuka TtsEngine) dan src/tts/webSpeechEngine.ts dibuat; src/App.tsx dipindah memakai antarmuka itu (perilaku UI sama). ARCHITECTURE.md dan TODO.md diperbarui.
- Pengujian: `tsc --noEmit` lolos di sandbox Claude. Tidak dijalankan di browser; belum ada uji dengar.
- Catatan: ini bukan keputusan provider; hanya memisahkan UI dari mesin supaya provider bisa ditambah nanti.
- Commit: BELUM.
- Langkah berikutnya: tetap menunggu hasil uji pemilik (Edge, tts-poc, piper-poc).

## Sesi 9 — 2026-12-14 — Konfirmasi lisensi Piper id_ID
- Pekerjaan: baca HANDOFF/PROJECT_STATUS/TODO/DEVELOPMENT_LOG, verifikasi struktur src vs dokumen (sinkron). Baca README repo asli github.com/s-sakti/data_indsp_news_tts lewat web_fetch: dataset CC BY-NC-SA 4.0 (non-komersial, share-alike, salinan publik tanpa izin dilarang), satu pembicara PEREMPUAN. Koreksi catatan lama yang menulis 'laki-laki'. Cari petunjuk CORS Azure: hanya bukti tidak langsung, bukan jawaban.
- File diubah: TTS_RESEARCH.md, HANDOFF.md, TODO.md, DEVELOPMENT_LOG.md.
- Pengujian: tidak ada (riset dokumen). Kode tidak diubah.
- Masih terbuka: CORS Azure/Google (butuh uji POC), SSML id-ID, daftar suara Google non-Chirp, package-lock.json, hasil uji dengar pemilik.
- Commit: BELUM (menunggu push pemilik).
- Langkah berikutnya: pemilik jalankan tts-poc.html dan piper-poc.html lalu isi TTS_POC_RESULTS.md.

## Sesi 10 — 2026-12-14 — Suara Natural Edge baru muncul setelah Read Aloud
- Laporan pemilik: di Edge, suara Natural hanya bisa dipakai jika Read Aloud diklik dulu. Dugaan penyebab (konsisten dengan laporan, belum dibuktikan dari dokumentasi): Edge memuat suara online secara malas.
- Perubahan: `refreshVoices()` opsional di TtsEngine (types.ts); implementasi di webSpeechEngine.ts (ucapan senyap volume 0 lalu cancel, lalu pantau jumlah suara sampai stabil, maks ~4 detik); App.tsx: pemanasan otomatis pada klik pertama (khusus Edge), tombol "Muat ulang suara", petunjuk peringatan diperbarui (Read Aloud Ctrl+Shift+U sebagai cadangan).
- Pengujian: `npm install` + `tsc --noEmit` lolos di sandbox Claude. BELUM dijalankan di Edge: belum diketahui apakah ucapan senyap cukup memancing suara Natural. Jika tidak, cadangannya tetap membuka Read Aloud sekali.
- Commit: BELUM (menunggu push pemilik).
- Langkah berikutnya: pemilik uji di Edge (buka halaman, klik di mana saja, lihat apakah Gadis/Ardi Online muncul; jika tidak, tekan Muat ulang suara) dan laporkan hasilnya.

## Sesi 11 — 2026-12-14 — Riset suara Google id-ID
- Pekerjaan: cari daftar suara id-ID Google non-Chirp. Hanya sumber pihak ketiga yang memuatnya (Wavenet A-D, Standard A-D; Neural2 tidak ditemukan); tabel resmi tidak terbaca baris Indonesia-nya. Ditemukan selisih info kuota gratis WaveNet (1 juta vs 4 juta) antar sumber; dicatat untuk dicek saat memutuskan.
- File diubah: TTS_RESEARCH.md, DEVELOPMENT_LOG.md. Kode tidak diubah.
- Pengujian: tidak ada (riset dokumen).
- Masih terbuka: SSML id-ID (Azure dan Google), CORS, hasil uji pemilik (Edge, kedua POC), package-lock.json.
- Commit: BELUM.

## Sesi 13 — 2026-12-14 — Perbaikan angka terpotong
- Bug: `splitSentences` (src/tts/langDetect.ts) memotong di setiap titik, sehingga "1.000.000", "87.5", "07.30" terbaca putus-putus.
- Perbaikan: titik yang diapit dua angka tidak lagi dianggap akhir kalimat.
- Pengujian: 6 contoh teks (lama vs baru) dan `npm run build` lolos di sandbox Claude (salinan repo dari GitHub dengan perubahan yang sama). BELUM diuji dengar di Edge. Singkatan bertitik (mis. "dr.", "dll.") masih dipotong.
- Commit: BELUM (menunggu push pemilik).

## Sesi 14 — 2026-12-14 — Singkatan bertitik
- Perbaikan (src/tts/langDetect.ts): titik pada gelar (dr., drs., Prof., Mr., Mrs., Hj., KH., H.), "No./hal./hlm." sebelum angka, dan "dll./dsb./dst./dkk." yang diikuti huruf kecil atau koma tidak lagi dianggap akhir kalimat.
- Pengujian: `npm run build` lolos dan 8 contoh teks sesuai harapan di sandbox Claude. BELUM diuji dengar di Edge.
- Commit: BELUM (termasuk sesi 13).

## Sesi 15 — 2026-12-14 — Edge utama, Google Cloud opsional (unduh MP3)
- Keputusan pemilik: suara Edge sebagai utama, Google Cloud TTS sebagai opsional. Pemilik melaporkan Edge bisa.
- Kunci API: milik pengguna, diketik saat dipakai, hanya di memori halaman.
- File baru: src/tts/googleTts.ts, src/GooglePanel.tsx. Diubah: src/App.tsx, src/styles.css, package.json (@breezystack/lamejs, LGPL-3.0).
- Audio tiap bagian di-decode ke PCM, disambung, lalu di-encode ulang menjadi satu MP3 mono 24 kHz.
- Pengujian di sandbox Claude: `npm run build` lolos; uji Chromium dengan API Google TIRUAN: galat kunci tampil, MP3 terunduh dan terbaca ffprobe (4,8 detik). BELUM diuji dengan kunci dan API Google asli (termasuk CORS).
- Commit: sudah di-push pemilik (commit "2").

## Sesi 16 — 2026-12-14 — Simpan otomatis
- src/App.tsx: teks, mode bahasa, kecepatan, nada, dan pilihan suara Edge disimpan di localStorage. Kunci API Google dan pilihan suara Google tidak disimpan.
- Pengujian di sandbox Claude (Chromium): teks/mode/kecepatan kembali setelah muat ulang; kunci tidak ada di penyimpanan; data rusak tidak membuat aplikasi gagal. Pilihan suara Edge BELUM diuji (Chromium sandbox tidak punya suara itu).
- Commit: BELUM.

## Sesi 17 — 2026-12-14 — Tombol penanda bahasa
- src/App.tsx: tombol "Tandai Indonesia/Inggris/Arab" membungkus teks yang diblok (menandai ulang mengganti penanda, tidak bertumpuk) dan penghitung karakter (perkiraan teks yang dibacakan).
- Pengujian di sandbox Claude: `npm run build` lolos; uji Chromium: tandai lalu tandai ulang menghasilkan teks yang benar.
- Commit: BELUM (termasuk sesi 16).

## Sesi 18 — 2026-12-14 — PHASE 7: scene
- File baru: src/SceneBar.tsx. Diubah: src/App.tsx, src/GooglePanel.tsx, src/tts/googleTts.ts, src/styles.css.
- Scene: tambah, pilih, geser, hapus (dengan konfirmasi); teks lama otomatis jadi Scene 1; MP3 per scene atau gabungan.
- Pengujian di sandbox Claude: `npm run build` lolos; uji Chromium (API Google tiruan): migrasi teks lama, geser, muat ulang, MP3 gabungan sesuai urutan, hapus. BELUM diuji di Edge atau dengan Google asli.
- Commit: sesi 16-17 sudah di-push (commit "3"); sesi 18 BELUM.

## Sesi 19 — 2026-12-14 — Cadangan proyek
- File baru: src/ProjectFile.tsx; src/App.tsx memakainya. Simpan scene, mode, kecepatan, nada ke .json dan buka kembali (dengan konfirmasi). Kunci API dan pilihan suara tidak ikut.
- Pengujian di sandbox Claude: `npm run build` lolos; uji Chromium: simpan, buka lagi, file salah ditolak.
- Commit: BELUM (termasuk sesi 18).
