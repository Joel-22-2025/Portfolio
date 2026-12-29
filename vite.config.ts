import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  // Deux pages : / (développeur) et /designer.
  build: { rolldownOptions: { input: ['index.html', 'designer.html'] } },
})
