# SPEC — AI Video Composer & Final MP4 Export

Permintaan tambahan dari pemilik (2026-12-14). Ringkasan faithful; JANGAN dianggap sudah diimplementasikan.

## Tujuan
Voiceover Studio jadi aplikasi produksi video edukasi end-to-end: naskah → scene → prompt Google Flow → impor video per scene → TTS → timeline → subtitle/musik/transisi → render satu file MP4 valid dengan audio tertanam.

## Dependensi (SEMUA BELUM ADA per 2026-12-14)
AI Scriptwriter, Prompt Template Manager, Structured Script, AI Scene Planner, Google Flow Prompt Generator, TTS Audio Generator, Video Production Workspace, scene editor, penyimpanan IndexedDB. Fitur video tidak boleh dimulai sebelum fondasi ini (PHASE 1-12 master prompt) ada. Catatan: AI Scriptwriter/Scene Planner butuh provider LLM, jadi butuh backend/serverless (tanpa API key di frontend) — keputusan belum dibuat.

## Aturan keras
- Google Flow TIDAK diasumsikan punya API. Alur: ekspor prompt → buat video di Flow → impor hasil.
- Dilarang MP4 palsu / ganti ekstensi. Wajib encoding nyata (FFmpeg WASM atau backend) dan uji file hasil.
- Jangan tampilkan pilihan (resolusi, fps, ducking, normalisasi loudness, crossfade) yang tidak benar-benar didukung.
- Video besar di IndexedDB/file handling, bukan localStorage; tampilkan ukuran & peringatan ruang; jangan hapus sumber tanpa persetujuan.
- Pencocokan nama file ke scene (scene-01.mp4) wajib konfirmasi bila ambigu.
- Jangan potong narasi otomatis tanpa pemberitahuan; subtitle estimasi harus ditandai estimasi.
- Rendering adaptif: lokal (FFmpeg WASM + Worker, batas RAM mobile dievaluasi) vs backend terpisah dengan persetujuan pengguna. Jangan janjikan semua perangkat sanggup.

## Fitur
1. Import video (multi-upload, drag&drop, preview, ganti/hapus, validasi, deteksi durasi/resolusi/fps bila bisa; MP4 prioritas, WebM jika pipeline mendukung).
2. Sinkronisasi per scene (video ikut audio / audio ikut video / durasi manual, trim, jeda, fade audio, perpanjang visual).
3. Timeline: track Video, Narasi, Musik, Subtitle; urut/geser/potong/transisi/preview; versi sederhana di mobile.
4. Audio mixing: volume narasi & musik, fade, opsi tanpa musik, ducking jika memungkinkan, tanpa clipping.
5. Subtitle otomatis dari narasi (timestamp provider diprioritaskan), edit, gaya, safe area, tertanam atau SRT.
6. Transisi: cut, fade, crossfade jika didukung.
7. Render Final Video: validasi semua scene, progres, error handling, preview, download. Aspect 16:9/9:16/1:1, 720p/1080p, fit/fill/crop/blur background, nama file.
8. Preset: YouTube Landscape, Shorts, Reels, TikTok, Presentation, Educational Video.
9. QC akhir: MP4 terbuka, tidak blank, audio terdengar, durasi & urutan benar, subtitle sesuai, aspect/resolusi benar.
10. Dashboard progres: script, scene, Flow prompts, video imported, audio generated/approved, subtitle, timeline, ready to render, exported.

## Tahap
M Video Media Import → N Sinkronisasi → O Timeline → P Audio Mixing → Q Subtitle → R Transisi → S Rendering Engine → T MP4 Export → U Optimasi Mobile → V Final QA & Deployment. Boleh dipecah lagi.

## Status
NOT STARTED seluruhnya.
