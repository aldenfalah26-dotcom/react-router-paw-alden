import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Menentukan sub-folder deploy di aldendev.site/pertemuan-8/
  base: '/pertemuan-8/',
})
