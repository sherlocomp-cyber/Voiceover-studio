# TECHNOLOGY DECISIONS

Format tiap keputusan: tanggal, keputusan, alasan, alternatif, status.

## TD-001 — Frontend stack (2026-12-14) — SEMENTARA
- Keputusan: Vite 5 + React 18 + TypeScript.
- Alasan: build statis ke GitHub Pages, ekosistem audio/web luas, build terverifikasi di sandbox.
- Status: boleh diubah dengan alasan kuat setelah PHASE 4.

## Menunggu hasil riset/POC (jangan diputuskan dari asumsi)
- Provider TTS utama dan fallback (PHASE 2-3).
- MP3 encoder.
- State management.
- Rendering video: FFmpeg WASM vs backend.
- Provider LLM untuk fitur AI scriptwriter/scene planner.
