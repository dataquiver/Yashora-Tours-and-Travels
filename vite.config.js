import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://<user>.github.io/yashora-tours/
export default defineConfig({
  plugins: [react()],
  base: '/yashora-tours/',
})
