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
- Lisensi suara bervariasi; satu agregator menandai suara News (Indonesian) "personal/non-komersial". Lisensi HARUS dicek langsung sebelum dipakai.
- Opsi ini memberi privasi penuh dan tanpa biaya API, tapi kualitas/kealamian dan kemampuan SSML/jeda perlu diuji; bobot unduhan model besar untuk mobile.

### Microsoft Edge Read Aloud
- TIDAK diriset di sesi ini. Prinsip dari master prompt: jangan mengklaim bisa dikendalikan bebas oleh JavaScript. Jalur tidak resmi (mis. pustaka pihak ketiga yang memanggil layanan Edge) berisiko dari sisi ketentuan layanan dan stabilitas; wajib dinilai sebelum dipertimbangkan.

## Kandidat arsitektur sementara (belum keputusan)
Prioritas dari pemilik (2026-12-14): sebisa mungkin GRATIS.
- Opsi paling gratis tanpa akun: Piper lokal (id_ID-news_tts-medium) dan SpeechSynthesis untuk preview. Catatan lisensi: mesin Piper terbaru (piper1-gpl) dan phonemizer espeak-ng berlisensi GPL-3.0; membundel ke aplikasi yang didistribusikan punya konsekuensi lisensi yang harus dinilai. Lisensi dataset suara id_ID news_tts BELUM terkonfirmasi (hanya terlihat label non-komersial di satu agregator).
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
