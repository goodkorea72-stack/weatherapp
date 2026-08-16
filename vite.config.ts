import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages 서브경로 배포용
  base: '/weatherapp/',
  plugins: [react(), tailwindcss()],
})
