import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(),tailwindcss(),],
  server: {
    proxy: {
      // Intercept any local network calls starting with "/api-fmi"
      '/api-fmi': {
        target: 'https://fm.idiosol.com',
        changeOrigin: true,
        secure: false, // Prevents self-signed SSL cert blockages if applicable
        rewrite: (path) => path.replace(/^\/api-fmi/, ''),
      },
    },
  },
});