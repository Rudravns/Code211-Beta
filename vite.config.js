import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use root paths for the code211.net custom domain.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
