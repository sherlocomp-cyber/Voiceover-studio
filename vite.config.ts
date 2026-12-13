import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base harus sama dengan nama repo agar GitHub Pages berfungsi
export default defineConfig({
  base: '/Voiceover-studio/',
  plugins: [react()],
});
