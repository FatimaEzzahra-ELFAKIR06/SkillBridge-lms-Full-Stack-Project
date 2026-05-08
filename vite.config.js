import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxy API to Laravel during dev so the browser talks only to :5173 — no CORS preflight issues.
// Backend must run on port 8000 (php artisan serve / WAMP).
export default defineConfig({
  plugins: [react()],
  server: {
    // Fallback if you switch api.js back to baseURL "/api". Vite 7 uses http-proxy-3 — keep target as origin root.
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        secure: false,
      },
      '/sanctum': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
