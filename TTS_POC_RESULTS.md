# TTS POC RESULTS

Status: IN PROGRESS. Alat uji sudah ada; HASIL UJI DENGAR BELUM ADA (harus dijalankan pemilik di perangkatnya).

## Alat uji
`poc/tts-poc.html` — satu file, tanpa dependensi. Cara pakai: buka langsung di Chrome/Edge (klik dua kali) atau `npx vite preview`/server statis apa pun. Kunci API hanya di memori halaman.
Pemeriksaan skrip (2026-12-14): sintaks JavaScript valid (`node --check`) dan semua elemen yang dirujuk ada. Belum dijalankan di browser oleh Claude, jadi perilaku nyata belum teruji.

Isinya:
1. Web Speech API: daftar suara Indonesia di perangkat, putar teks uji. Preview saja.
2. Azure Speech (kunci sendiri): sintesis MP3, cek CORS, header MP3, decode, durasi, unduh.
3. Google Cloud TTS (kunci sendiri): daftar suara id-ID asli dari API, sintesis MP3, cek yang sama.
4. Piper (lokal gratis): alat uji terpisah `poc/piper-poc.html` (dibuat sesi 5). Harus dijalankan lewat `npm run dev` (bukan klik dua kali) karena penyimpanan model memakai OPFS. Menghasilkan WAV, bukan MP3. Pemeriksaan skrip (2026-12-14): sintaks valid (`node --check`) dan semua id elemen cocok; BELUM dijalankan di browser, jadi pemuatan pustaka dari esm.sh dan unduhan model belum teruji.

## Teks uji
Salam Arab, tanggal, angka, singkatan (KKM, Kemendikbud), persen desimal, istilah Arab/Islami, satu kalimat Inggris. Teks sama untuk semua provider (ada di halaman).

## Tabel hasil (isi setelah uji nyata)
Skala kualitas 1-5 (subjektif, catat siapa yang menilai).

| Provider/Suara | Perangkat/Browser | Kealamian | Angka & singkatan | Istilah Arab | Kata Inggris | MP3 valid? | CORS ok? | Catatan |
|---|---|---|---|---|---|---|---|---|
| Web Speech (suara id Windows/Edge) | | | | | | tidak ada MP3 | - | |
| Azure id-ID-GadisNeural | | | | | | | | |
| Azure id-ID-ArdiNeural | | | | | | | | |
| Google id-ID (suara terdaftar) | | | | | | | | |
| Piper id_ID-news_tts-medium | | | | | WAV (bukan MP3) | - | alat uji: poc/piper-poc.html, belum dijalankan |

## Keputusan
Belum ada. Jangan memilih provider sebelum tabel terisi.
