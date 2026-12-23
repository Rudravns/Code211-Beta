import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site URL: https://rudravns.github.io/Code211-Beta/
// For a custom domain (e.g. code211.net), change the fallback to '/'.
// You can also override it at build time via BASE_PATH=/ npm run build.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/Code211-Beta/',
})
