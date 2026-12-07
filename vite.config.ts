import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Публичные методы бэкенда: /api/public/* в разработке уходит на dev-бэкенд
// (на продакшене то же делает public/_redirects)
const apiProxy = {
  '^/api/public/': {
    target: 'https://back.dev.k12.kz',
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/api/, ''),
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    host: true,
    proxy: apiProxy,
  },
  preview: {
    proxy: apiProxy,
  },
})
