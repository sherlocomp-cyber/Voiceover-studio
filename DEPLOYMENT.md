# DEPLOYMENT

Target: https://sherlocomp-cyber.github.io/Voiceover-studio/

## Mekanisme
GitHub Actions (`.github/workflows/deploy.yml`) build dengan Node 20 dan deploy `dist/` ke GitHub Pages setiap push ke `main`.

## Prasyarat (dilakukan pemilik)
Repo Settings > Pages > Build and deployment > Source: **GitHub Actions**.

## Status
BELUM DIVERIFIKASI. Belum ada run Actions yang dicek, URL publik belum diuji.

## Catatan
- `base` Vite harus `/Voiceover-studio/`.
- Workflow memakai `npm install`; ganti ke `npm ci` setelah package-lock.json di-commit.
- Backend/serverless (jika dipakai) belum ada.
