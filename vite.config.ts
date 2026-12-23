import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/AEO-AI-Search-Brand-Visibility-Monitor/',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
  },
});

