import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://dataquiver.github.io/Yashora-Tours-and-Travels/
export default defineConfig({
  plugins: [react()],
  base: '/Yashora-Tours-and-Travels/',
})
