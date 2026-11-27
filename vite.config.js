import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps every asset path relative, so the same build works on
// GitHub Pages (username.github.io/repo/), a custom domain, Netlify or Vercel.
export default defineConfig({
  plugins: [react()],
  base: './',
})
