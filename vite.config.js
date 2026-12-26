import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vaihda osoite tarvittaessa: DEV_HOST=<osoite> npm run dev
const host = process.env.DEV_HOST || '127.0.0.1'

export default defineConfig({
  plugins: [vue()],
  server: {
    host,
    port: 4173,
    strictPort: true,
  },
  preview: {
    host,
    port: 4173,
    strictPort: true,
  },
})
