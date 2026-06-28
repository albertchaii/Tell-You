import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const bibleProxy = {
  '/api/bible': {
    target: 'https://beeble.vercel.app',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api\/bible/, '/api/v1'),
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: bibleProxy,
  },
  preview: {
    proxy: bibleProxy,
  },
})
