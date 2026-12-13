# TTS RESEARCH

Status: IN PROGRESS. Riset meja (desk research) 2026-12-14. Belum ada pengujian suara atau MP3 (itu PHASE 3, lihat TTS_POC_RESULTS.md). Kesimpulan di sini bersifat sementara.

## Temuan terverifikasi dari sumber (2026-12-14)

### Web Speech API / SpeechSynthesis (browser)
- Tidak menghasilkan file; suara berasal dari OS/browser pengguna sehingga berbeda di tiap perangkat. Sumber: AssemblyAI blog; thread W3C public-speech-api (2021): tidak ada cara mengalirkan audio ke Web Audio API (isu WICG/speech-api #69); catatan komunitas: tidak ada SSML dan tidak ada capture output.
- Kesimpulan: hanya cocok untuk PREVIEW cepat. Tidak boleh dipakai untuk ekspor MP3 (merekam lewat mikrofon = bukan solusi andal).

### Azure AI Speech
- Suara Indonesia ada: id-ID-GadisNeural (perempuan) dan id-ID-ArdiNeural (laki-laki); juga jv-ID dan su-ID. Arab tersedia banyak locale (mis. ar-SA, ar-EG).
- Biaya (halaman Microsoft, dikutip lewat artikel pihak ketiga): Free F0 = 0,5 juta karakter neural per bulan; bayar sekitar US$15-16 per 1 juta karakter. F0 dibatasi sekitar 20 request/menit.
- Perlu akun Azure + kunci API → tidak boleh di frontend; butuh backend/serverless atau pengguna memasukkan kunci sendiri (keputusan terbuka).
- BELUM diverifikasi: dukungan SSML (style/prosody/lexicon) untuk id-ID, format output MP3 lewat REST, CORS dari browser, kualitas nyata.

### Google Cloud Text-to-Speech
- Output mendukung MP3 (halaman produk). 380+ suara, 75+ bahasa/varian.
- Harga (halaman resmi): Standard dan WaveNet gratis 4 juta karakter pertama per bulan lalu US$4 per 1 juta; Neural2 gratis 1 juta lalu US$16; Chirp 3 HD gratis 1 juta lalu US$30; Studio gratis 1 juta lalu US$160. Perlu billing aktif; pelanggan baru dapat kredit US$300.
- BELUM diverifikasi: daftar suara id-ID per tipe (Standard/WaveNet/Neural2/Chirp), SSML id-ID, CORS/auth dari browser.

### Open source / lokal: Piper
- Ada suara Indonesia id_ID-news_tts-medium (sekitar 60 MB, model ONNX) di rhasspy/piper-voices; proyek pihak ketiga "tutur" menyediakan suara Piper Indonesia (4 pembicara, ~20 MB, bisa jalan di browser; catatan: lemah pada nomor telepon dan kata Inggris).
- Lisensi suara Indonesia (id_ID-news_tts-medium): TEMUAN BARU 2026-12-14 — dataset sumber INDspeech_NEWS_TTS (Sakti dkk., 2008) tercatat CC-BY-NC-SA 4.0 (non-komersial, share-alike) di repo SEACrowd/indspeech_news_tts di Hugging Face (file LICENSE dan README). TERKONFIRMASI dari repo asli github.com/s-sakti/data_indsp_news_tts (dibaca 2026-12-14; README + file LICENSE_CC-BY-NC-SA-4.0.txt): data berlisensi CC BY-NC-SA 4.0, gratis hanya untuk non-komersial, wajib mengutip makalah Sakti dkk., turunan harus berlisensi sama, dan salinan dataset tidak boleh dibagikan publik tanpa izin pembuat. Dikembangkan ATR Jepang dalam proyek A-STAR. Sebelumnya MODEL_CARD Piper hanya menulis "License: See URL", dan reviewer proyek lain (jub0t/Concat PR #383) menolak membundelnya. Konsekuensi praktis: jangan dibundel atau dipakai komersial; cukup untuk uji pribadi. Repo piper-voices menyatakan MIT secara keseluruhan, tetapi itu tidak otomatis menghapus syarat dataset. KOREKSI: README repo asli menyebut dataset direkam SATU pembicara PEREMPUAN (SPK00_F, bahasa Indonesia baku, 16 kHz, 2.012 kalimat). Catatan lama 'laki-laki' tidak cocok dengan sumber ini dan belum terverifikasi; jenis kelamin suara model Piper id_ID-news_tts-medium harus didengar langsung di poc/piper-poc.html. Catatan: model Piper itu diasumsikan dilatih dari dataset ini, tetapi hubungan itu belum dibuktikan dari model card.
- Pustaka browser: @mintplex-labs/piper-tts-web 1.0.4 (MIT, fork dari @diffusion-studio/vits-web, rilis terakhir sekitar setahun lalu; berjalan di ONNX Runtime, model disimpan di OPFS, API: voices(), download(), predict() mengembalikan WAV, stored()). Dipakai di poc/piper-poc.html, belum diuji.
- Mesin Piper terbaru (piper1-gpl) berlisensi GPL-3.0 (kode), dan espeak-ng GPL-3.0.
- Kesimpulan: Piper dengan suara id_ID-news_tts-medium cocok untuk uji pribadi/POC, TIDAK untuk dikirim ke pengguna atau dipakai komersial (lisensi dataset sumber terkonfirmasi non-komersial; kecuali pembuat dataset memberi izin tertulis).
- Opsi ini memberi privasi penuh dan tanpa biaya API, tapi kualitas/kealamian dan kemampuan SSML/jeda perlu diuji; bobot unduhan model besar untuk mobile.

### Microsoft Edge Read Aloud (diriset 2026-12-14)
- Tidak ada API resmi untuk dipakai aplikasi pihak ketiga. Yang ada hanya klien tidak resmi hasil rekayasa balik protokol (edge-tts dan porting-nya) yang membuka WebSocket ke speech.platform.bing.com. Gratis, menghasilkan MP3 dan metadata batas kata (berguna untuk subtitle), dengan 400+ suara neural termasuk Indonesia.
- Rapuh: butuh token Sec-MS-GEC yang dihitung dari waktu dan token klien bawaan; pengelola pustaka menyebut Microsoft memutar konstanta versi dan layanan bisa mengembalikan HTTP 403 sampai pustaka diperbarui.
- Handshake butuh header Origin dan User-Agent khas Edge. Proyek pihak ketiga memakai jembatan lokal Node (127.0.0.1) karena header itu disaring; dari halaman web di GitHub Pages hal ini hampir pasti tidak bisa langsung (kesimpulan saya dari fakta ini, BELUM diuji).
- Status ketentuan layanan: tidak ditemukan izin resmi untuk memakainya di produk. Risiko: dapat diblokir sewaktu-waktu. Jangan dijadikan tulang punggung aplikasi; kalau dipakai, hanya sebagai opsi eksperimental opsional yang jelas diberi label.
- Catatan terpisah: di browser Edge, SpeechSynthesis sering menampilkan suara "online (Natural)" yang bagus, tetapi tetap tidak bisa diekspor (hanya preview).

### Azure: tambahan verifikasi (2026-12-14)
- Halaman dokumentasi Microsoft menunjukkan suara HD id-ID-Ardi:DragonHDLatestNeural dan id-ID-Gadis:DragonHDLatestNeural berstatus Preview (jadi ada pilihan di atas Neural biasa, tapi belum GA). Suara HD hanya mendukung sebagian elemen SSML, suara non-HD mendukung set SSML penuh.
- Masih BELUM terjawab: dukungan style/lexicon khusus id-ID untuk Gadis/Ardi Neural biasa, format MP3 via REST, dan CORS dari browser (halaman dokumen utama sulit dibaca penuh lewat pencarian). Cara paling pasti: uji langsung lewat poc/tts-poc.html dengan kunci sendiri.
- Petunjuk tidak langsung CORS (2026-12-14, BUKAN bukti): dokumentasi REST Azure menyebut alur tukar kunci dengan token (endpoint issueToken, header Authorization: Bearer) dan contoh GitHub thomasgauvin/Azure-Cognitive-Services-Speech-Azure-Functions-demo memakai Azure Function hanya untuk membuat token, lalu browser memanggil layanan Speech langsung. Itu mengisyaratkan panggilan langsung dari browser dengan token mungkin berjalan, tetapi tidak ada pernyataan CORS resmi yang ditemukan. Jangan anggap terjawab sebelum poc/tts-poc.html dijalankan.

### Google: tambahan verifikasi (2026-12-14)
- Dokumentasi Chirp 3: HD (docs.cloud.google.com/text-to-speech/docs/chirp3-hd) mencantumkan Indonesian (id-ID) dan Arabic (ar-XA) di daftar bahasa; ada 30 nama suara bergaya (mis. Achernar perempuan, Charon laki-laki; nama lengkap berpola id-ID-Chirp3-HD-<Nama>). Format keluaran metode batch termasuk MP3 (metode streaming tidak mencantumkan MP3). Wilayah mencakup global, us, eu, dan asia-southeast1.
- Suara id-ID non-Chirp (sesi 11, sumber PIHAK KETIGA, tabel resmi Google tidak terbaca baris id-ID-nya): id-ID masuk daftar bahasa yang didukung (codelab resmi Google). Output list_voices yang dikutip repo cahya-wirawan/artificial-commonvoice menunjukkan id-ID-Wavenet-A (perempuan), -B (laki-laki), -D (perempuan) dengan 24 kHz; agregator ttsfree.com mencantumkan Wavenet A-D (A,D perempuan; B,C laki-laki) dan Standard A-D (A,D perempuan; B,C laki-laki). Neural2 id-ID tidak ditemukan di sumber mana pun. Catatan harga: repo pihak ketiga yang lebih tua menyebut kuota gratis WaveNet 1 juta karakter, sedangkan halaman resmi yang dicatat di atas menyebut 4 juta; yang berlaku harus dicek di halaman harga resmi saat memutuskan.
- Masih BELUM terjawab: SSML id-ID, CORS/autentikasi dari browser, dan konfirmasi daftar suara id-ID dari tabel resmi. Daftar nyata dapat dilihat lewat tombol daftar suara di poc/tts-poc.html dengan kunci sendiri.

## Kandidat arsitektur sementara (belum keputusan)
Prioritas dari pemilik (2026-12-14): sebisa mungkin GRATIS.
- Opsi paling gratis tanpa akun: Piper lokal (id_ID-news_tts-medium) dan SpeechSynthesis untuk preview. Catatan lisensi: mesin Piper terbaru (piper1-gpl) dan phonemizer espeak-ng berlisensi GPL-3.0; membundel ke aplikasi yang didistribusikan punya konsekuensi lisensi yang harus dinilai. Lisensi dataset suara id_ID news_tts TERKONFIRMASI non-komersial (CC BY-NC-SA 4.0, repo asli).
- Opsi gratis dengan syarat akun: Azure F0 (0,5 juta karakter/bulan; biasanya butuh kartu untuk daftar) dan Google (kuota gratis tapi billing wajib aktif).
- Pola tanpa backend dan tanpa biaya hosting: pengguna memasukkan kunci miliknya sendiri (BYOK), asalkan CORS mengizinkan (diuji di poc/tts-poc.html).
- Preview cepat: SpeechSynthesis (tanpa ekspor).
- Tentukan di PHASE 3 setelah uji dengar teks Indonesia (angka, singkatan, istilah asing, istilah Arab).

## Pertanyaan terbuka untuk PHASE 3
1. Seberapa natural Gadis/Ardi vs Google id-ID vs Piper pada teks edukasi?
2. Apakah timestamp kata/kalimat tersedia (untuk subtitle)? Azure punya event batas kata; verifikasi.
3. Bisakah panggilan langsung dari browser (CORS) atau wajib proxy?
4. Pelafalan istilah Arab dan Islami: perlu lexicon/SSML phoneme?
5. Siapa yang menyediakan akun/kunci API dan membayar jika melewati kuota gratis?
